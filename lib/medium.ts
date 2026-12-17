import type { Post } from "@/content/content";

/* Reads the latest posts from a Medium profile's RSS feed, on the server. The page is rebuilt in the
   background at most every six hours, so a new post shows up without a redeploy. */
const REVALIDATE_SECONDS = 6 * 60 * 60;
/* In dev, ask every time: a cached feed is refreshed behind our back, and on a network that blocks
   Medium Next prints each failed refresh as an error that the catch below never sees. */
const CACHING: RequestInit =
  process.env.NODE_ENV === "development" ? { cache: "no-store" } : { next: { revalidate: REVALIDATE_SECONDS } };
const WORDS_PER_MINUTE = 230;
const EXCERPT_CHARS = 170;

/** The feed address for a Medium profile or publication URL, or null if it isn't one. */
export function feedUrl(profile: string): string | null {
  let url: URL;
  try {
    url = new URL(profile);
  } catch {
    return null;
  }
  const path = url.pathname.replace(/\/+$/, "");
  if (url.hostname === "medium.com" || url.hostname === "www.medium.com") {
    /* medium.com/@name or medium.com/publication */
    const first = path.split("/")[1];
    return first ? `https://medium.com/feed/${first}` : null;
  }
  /* name.medium.com, or a custom domain: both serve /feed */
  return `${url.origin}/feed`;
}

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };

function decode(s: string) {
  return s.replace(/&(#x?[0-9a-f]+|\w+);/gi, (m, code: string) => {
    if (code[0] === "#") {
      const n = code[1] === "x" || code[1] === "X" ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
      return Number.isFinite(n) ? String.fromCodePoint(n) : m;
    }
    return ENTITIES[code.toLowerCase()] ?? m;
  });
}

function tag(xml: string, name: string) {
  const raw = xml.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`))?.[1] ?? "";
  return raw.replace(/^\s*<!\[CDATA\[/, "").replace(/\]\]>\s*$/, "").trim();
}

function plainText(html: string) {
  return decode(
    html
      .replace(/<figure[\s\S]*?<\/figure>/g, " ")
      .replace(/<h[1-4][^>]*>[\s\S]*?<\/h[1-4]>/g, " ")
      .replace(/<\/(p|h4|li|blockquote)>/g, " ")
      .replace(/<[^>]+>/g, ""),
  )
    .replace(/\s+/g, " ")
    .trim();
}

function excerpt(text: string) {
  if (text.length <= EXCERPT_CHARS) return text;
  const cut = text.slice(0, EXCERPT_CHARS);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

/**
 * A cover image address on Medium's own CDN, resized and in WebP (about 70 KB instead of 1 MB).
 * The feed gives old cdn-images-1 addresses that redirect; this skips the redirect.
 */
export function mediumImage(src: string, width = 1200): string {
  const id = src.match(/^https:\/\/(?:cdn-images-1|miro)\.medium\.com\/.*?\/([^/]+\*[^/]+)$/)?.[1];
  return id ? `https://miro.medium.com/v2/resize:fit:${width}/format:webp/${id}` : src;
}

/** Turns the feed into posts. Exported so it can be checked against a saved feed. */
export function parseFeed(xml: string): Post[] {
  return Array.from(xml.matchAll(/<item>([\s\S]*?)<\/item>/g), ([, item = ""]) => {
    const html = tag(item, "content:encoded") || tag(item, "description");
    const text = plainText(html);
    /* A post's subtitle makes the best excerpt; otherwise its opening lines. Medium puts the subtitle
       as an h4 before the first paragraph, so an h4 further down is a section heading and is skipped. */
    const beforeFirstParagraph = html.split("<p")[0] ?? "";
    const subtitle = decode(tag(beforeFirstParagraph, "h4").replace(/<[^>]+>/g, "")).trim();
    /* The first real image; Medium also adds a 1px tracking image, which is skipped. */
    const image = Array.from(html.matchAll(/<img[^>]+src="([^"]+)"/g), (m) => m[1] ?? "").find(
      (src) => src.startsWith("https://") && !src.includes("/_/stat"),
    );
    const date = new Date(tag(item, "pubDate"));
    return {
      title: decode(tag(item, "title")),
      url: tag(item, "link").split("?")[0] ?? "",
      date: Number.isNaN(date.getTime()) ? "" : date.toISOString(),
      excerpt: excerpt(subtitle || text),
      image,
      minutes: Math.max(1, Math.round(text.split(" ").length / WORDS_PER_MINUTE)),
    };
  }).filter((p) => p.title && p.url);
}

/** Latest posts from the profile's feed, or an empty list if there is no profile or the feed can't be reached. */
export async function getMediumPosts(profile: string, limit: number): Promise<Post[]> {
  const feed = profile && feedUrl(profile);
  if (!feed) return [];
  try {
    const res = await fetch(feed, {
      /* Medium turns away requests that don't look like a browser or feed reader. */
      headers: {
        accept: "application/rss+xml, application/xml;q=0.9, */*;q=0.8",
        "user-agent": "Mozilla/5.0 (compatible; PortfolioFeedReader/1.0)",
      },
      ...CACHING,
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return [];
    return parseFeed(await res.text()).slice(0, limit);
  } catch {
    return [];
  }
}
