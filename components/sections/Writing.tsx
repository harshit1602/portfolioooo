import Image from "next/image";
import { links, writing, type Post } from "@/content/content";
import { getMediumPosts, mediumImage } from "@/lib/medium";
import { Frame } from "@/components/file/Frame";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Rich } from "@/components/ui/Rich";
import { TodoChip } from "@/components/ui/TodoChip";

const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" });

function meta(post: Post) {
  const parts = [post.date && dateFormat.format(new Date(post.date)), post.minutes && `${post.minutes} ${writing.minutes}`];
  return parts.filter(Boolean).join("  ·  ");
}

/** One post. The Read link stretches over the whole card, so the card is one click target. */
function PostCard({ post, feature }: { post: Post | null; feature: boolean }) {
  return (
    <article className="post-card relative flex h-full flex-col overflow-hidden rounded-[4px] border border-line bg-bg transition-colors hover:border-fg">
      {feature && (
        <div className="relative aspect-[16/9] border-b border-line bg-line/40">
          {post?.image ? (
            /* Loaded straight from Medium's CDN, which already resizes it; the browser can reach Medium
               on networks where this server can't. */
            <Image src={mediumImage(post.image)} alt="" fill unoptimized className="object-cover" />
          ) : (
            !post && (
              <span className="absolute inset-0 grid place-items-center text-mute">
                <TodoChip>cover image</TodoChip>
              </span>
            )
          )}
        </div>
      )}
      <div className="flex flex-1 flex-col p-5 md:p-7">
        {post && <p className="label text-mute">{meta(post)}</p>}
        <h3
          className={`font-display leading-[1.05] font-bold tracking-[-0.02em] ${feature ? "text-[clamp(1.625rem,2.1vw,2.125rem)]" : "text-[clamp(1.25rem,1.5vw,1.5rem)]"} ${post ? "mt-3" : ""}`}
        >
          {post ? post.title : <Rich text={writing.placeholder.title} />}
        </h3>
        <p className="mt-3 max-w-[38em] text-mute">{post ? post.excerpt : <Rich text={writing.placeholder.excerpt} />}</p>
        <div className="mt-auto pt-6">
          {post ? (
            <a
              href={post.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`${writing.read}: ${post.title}`}
              className="btn btn-line btn-sm after:absolute after:inset-0"
              data-cursor="read"
            >
              {writing.read}
              <span aria-hidden="true">&nbsp;↗</span>
            </a>
          ) : (
            <span className="text-mute">
              <TodoChip>Medium link</TodoChip>
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

/**
 * The latest Medium posts, read from the feed of links.medium on the server. Posts typed into
 * writing.posts show instead if the feed can't be reached. Placeholder cards show only while
 * links.medium is empty; with a link but no posts, the section just points to Medium.
 */
export async function Writing() {
  const fromFeed = await getMediumPosts(links.medium, writing.limit);
  const found = fromFeed.length ? fromFeed : writing.posts.slice(0, writing.limit);
  const posts: (Post | null)[] =
    found.length || links.medium ? found : Array.from({ length: writing.limit }, () => null);
  const [first, ...rest] = posts;

  return (
    <Frame id={writing.id} titleId="writing-title" tone="paper" place="right" className="wrap py-[var(--section)]">
      <div className="grid-12 gap-y-6">
        <div className="col-span-12 lg:col-span-8">
          <SectionTitle id="writing-title">
            {writing.heading}
          </SectionTitle>
          <p className="mt-6 max-w-[34em] text-lg">{posts.length ? writing.intro : writing.unavailable}</p>
        </div>
        <div className="col-span-12 lg:col-span-4 lg:self-end lg:justify-self-end">
          {links.medium ? (
            <a href={links.medium} target="_blank" rel="noreferrer" className="btn btn-primary" data-magnetic="">
              {writing.all}
              <span aria-hidden="true">&nbsp;↗</span>
            </a>
          ) : (
            <span className="text-mute">
              {writing.all} <TodoChip>link</TodoChip>
            </span>
          )}
        </div>
      </div>

      {first !== undefined && (
        <ul className="grid-12 mt-12 gap-y-6 md:mt-16">
          <li className={`col-span-12 ${rest.length ? "lg:col-span-7 lg:row-span-2" : ""}`}>
            <PostCard post={first} feature />
          </li>
          {rest.map((post, i) => (
            <li key={post?.url ?? i} className="col-span-12 md:col-span-6 lg:col-span-5">
              <PostCard post={post} feature={false} />
            </li>
          ))}
        </ul>
      )}
    </Frame>
  );
}
