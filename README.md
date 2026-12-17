# Harshit Goyal | I build products

A one-page portfolio for Harshit Goyal (PGDM, IMT Ghaziabad), laid out like a design file: every section is a frame with a name and a status on a light, dotted canvas, and large screens get a layers panel that floats on it. Finished work sits in solid frames; the sections that think out loud are boards with sticky notes you can drag. Small pins on the frames name the marketing class concept each section uses, and `/report` lists them all.

## Run it

Needs Node 20 or newer.

```powershell
npm install
```

```powershell
npm run dev
```

Open http://localhost:3000.

- `npm run build` makes a production build.
- `npm run lint` and `npm run typecheck` check the code.

## Edit the copy

Every word on the site is in `content/content.ts`, copied from `content.md`, which was converted from `content.docx`.

- Anything in `[square brackets]` shows as a dashed TODO tag. Replace it with the real thing.
- Links (email, LinkedIn, Medium, SitesforUX) are in the `links` object at the top of the file.
- The Writing section reads your latest posts from the Medium feed of `links.medium` (`lib/medium.ts`), and refreshes every 6 hours.
- Off the clock photos: drop any image into `public/outside/` and it shows up in its own shape. Name it `4-what-it-shows.jpg`: the number sets the order and the rest is read out by screen readers. An `.mp4` with the same name as a photo plays silently over it. Roles and interests are in `outside` in `content/content.ts`. Add `public/one-piece.jpg` and the anime tile shows it instead of the drawing.
- Sections: to add, rename or reorder one, change `frames` in `content/content.ts` and the order in `app/page.tsx`. Numbers, the layers panel and `/report` follow.
- Replace `public/cv.pdf` with the real CV, keeping the same file name.
- The hero photo is `public/harshit.jpg`. To swap it, replace the file, or change `hero.photo.src`. `hero.photo.focus` moves the crop (for example `"50% 30%"` shows more of the top).
- Everything still to fill in is listed in [TODO.md](TODO.md).
- The check against the brief is in [AUDIT.md](AUDIT.md).

## Structure

```
app/              layout (fonts, metadata, JSON-LD), page, /report, 404, OG image, sitemap, robots
components/
  hero/           headline intro, marquee
  file/           the design file: frames, statuses, layers panel, named cursors, selection box, sticky notes
  cases/          Case files panels and their visuals
  experience/     timeline
  sections/       every other section, each with its own motion file where it moves
  nav/ idea/ ui/  nav bar, footer, messy idea panel, small shared pieces
  motion/         smooth scroll, the visitor's "You" cursor, magnetic buttons
content/content.ts  all copy and links
lib/              fonts, motion loader, in-view hook
```

## Dependencies

- **next, react, react-dom:** the framework.
- **gsap:** scroll-linked motion: the proof count-up, stacking panels, timeline, map dot and text reveals. It loads after the first interaction, so it never delays the first paint.
- **lenis:** smooth scrolling. It loads the same way.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, choose Add New, then Project, and import the repository. The defaults are correct.
3. Deploy, then run PageSpeed Insights on the live URL.

## Search engines

- The title, description, role and topics are in `site` in `content/content.ts`. The structured data is built from them in `lib/jsonLd.ts`.
- The site's address comes from the project's main domain in Vercel. After changing the domain, deploy again. Only set `NEXT_PUBLIC_SITE_URL` to override it.
- Google Search Console: choose the "HTML tag" method, paste the code into `site.googleVerification`, deploy, click Verify, then submit `sitemap.xml`.
