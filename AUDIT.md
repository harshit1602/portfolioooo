# Audit

Checked on 9 December 2026 against section 8 (anti-generic rules) and section 9 (engineering bar) of the brief, using screenshots at 390, 768 and 1440 and a search of the code.

## Section 8: anti-generic rules

| Rule | Result | How it was checked |
| --- | --- | --- |
| No purple or blue gradients | Pass | The only gradients are the dots of the background grid. Colours are ink, paper, the canvas grey, signal, mute, butter and peach on the sticky notes, and rust (the design-file marks: the visitor's cursor, selections, the hero intro and the Uniflik scene). |
| No glow | Pass | The only soft shadows are the dark ones under the sticky notes and the layers panel, which lift them off the canvas. The other shadows draw 1px outlines. |
| No glassmorphism | Pass | No `backdrop-filter` or blur. Every surface is a flat colour. |
| No identical rounded card grids | Pass | Sections alternate numbers, stacked panels, a timeline, hanging passes, posts, sticky notes, a flow with arrows and a map. |
| No icon-in-a-circle feature blocks | Pass | No icon library is installed. The only drawn marks are the hero arrow and the map. |
| No emoji | Pass | A Unicode scan of `app`, `components`, `lib` and `content` finds none. |
| No "Hi, I'm Harshit" | Pass | The headline is the doc's. "I'm Harshit." opens the sub line, as the doc has it. |
| No pill badge above the headline | Pass | Nothing sits above the h1. The signal pill is the word "click" inside the headline, as the brief asks. |
| No chevron scroll cue | Pass | None. The marquee sits at the bottom of the hero instead. |
| No About Me / My Skills / Get in touch headings | Pass | Headings are the doc's. "Experience" is the brief's name for that section. The nav's "Contact" link is the one piece of UI wording added. |
| No lorem ipsum | Pass | Every word comes from `content.md` or the brief. Missing facts show as dashed TODO tags. |
| No fade-up on every element | Pass | Each section moves differently, or not at all. |
| Vary layout and motion section to section | Pass | See the list below. |

Motion by section:

| Section | Motion |
| --- | --- |
| Hero | Letters scatter then snap once the display font has loaded (at most 1.5 s), a cursor clicks the pill, and the letters loosen near the pointer. The section builds itself like a shared design file: twelve agent cursors fly in and huddle, drag guides along the layout, drag labelled frames with live sizes over the name, portrait, intro and buttons, type the name, scan in the portrait and drop in the intro and buttons, then leave while the status pill counts layers and settles on "Open to". About 4.5 s, using the browser's own animation API (no library). Skipped with reduced motion, where everything shows at once; if the script never runs, the hero shows after 8 s. The cursor tags then drift slowly. |
| Proof | On large screens the frame holds still on the canvas and the scroll moves the numbers sideways, each about half as tall as the screen. On phones, and with reduced motion, they are rows. Each number wipes in and counts up. |
| Case files | Each case is a frame on the board; they stack, and the covered one shrinks and fades; titles rise out of a mask; each visual runs while on screen (a tour of the QuibbleAI screens that moves in on each one and holds under the pointer, a scrolling site, a design file going from loose parts to handoff). The booking is a phone call the visitor picks up: the agent's lines are short clips that play only after that click, and the wave follows their volume. |
| Experience | The line draws itself and each stop lights up. |
| Off the clock | An endless row of photos, each in its own shape, bent into a curved wall: they turn and come closer towards the edges. It pauses on hover or focus, and the photo under the pointer faces you and leans with it. The roles are event passes that swing once when they come into view, and on hover. The interests move too: the One Piece mural pans on hover, routes cross a dotted map, a car laps a 44 and a target waits to be hit. With reduced motion the row stands still and scrolls sideways. |
| What I write about | None, apart from a hover border on each post. |
| Working with me | A flow on a board: a note, an arrow, a box. Each row can be dragged with a mouse. |
| Sound familiar? | Three sticky notes, which can be dragged with a mouse. |
| Positioning | The dot travels along a curve. |
| Scan | Four sticky notes, which can be dragged with a mouse. |
| Story | The pull quote lights up word by word with the scroll. |
| Whole page | A design file: frames and boards on a light dotted canvas. The frame being read is outlined, and each one moves from Draft to In review, Ready for dev and Shipped as it is read. The visitor's cursor is named "You" and draws a selection box with a size around cards; Harshit's cursor turns up by the case files heading, drags the dot on the map and points at the last button. The canvas dots light up around the pointer (`components/ui/LitDots.tsx`). With reduced motion the dots stay still. |
| Closing | The headline wipes up. |

With reduced motion, everything shows in its final state.

## Section 9: engineering bar

| Requirement | Result |
| --- | --- |
| TypeScript strict | Pass. `strict` and `noUncheckedIndexedAccess` are on, and `npm run typecheck` is clean. |
| All copy in one typed `content.ts` | Pass. Components hold no copy. |
| Small named components, tokens in CSS variables | Pass. Tokens live in `app/globals.css` and are exposed to Tailwind through `@theme`. |
| JS under 200 KB gzipped on first load | Pass, at 121 KB (116 KB before the hero photo, which uses `next/image`). GSAP and Lenis load only after the first scroll, touch, key press or pointer move. |
| Lighthouse mobile: performance 90+ | Borderline at 89, 90 and 90 over three local runs (Lighthouse simulated mobile). Largest paint is about 2.9 s, blocking time about 200 ms, layout shift under 0.01. Re-check with PageSpeed Insights once the site is on Vercel. |
| Lighthouse mobile: accessibility 100, SEO 100 | Pass. Accessibility is 100, best practices 100 and SEO 100 on `/` and on `/report`. |
| Responsive at 390, 768 and 1440 | Pass. There is no sideways scroll at any of the three widths. Below 1024px the case panels stop pinning and use simple reveals. |
| One h1, heading order, focus states, AA contrast | Pass. There is one h1 per page and h2 then h3 within sections. Focus rings are signal green (ink on paper). The idea panel, the marketing class pins (Escape closes a note) and the photo row in Off the clock (Tab focuses it, which pauses it) work from the keyboard. |
| SEO | Pass. The title and meta description name the role, college and internship people search for, plus Open Graph and Twitter tags, a generated OG image, `sitemap.xml` with images, `robots.txt` and JSON-LD for the profile page, the person, the site and SitesforUX. |
| No console errors | Pass at every width, with motion on and off. |
| Plain English commits, no emoji | Not done yet. There are no commits, because git is not set up in this folder. |

## Known gaps

- Performance sits right at the 90 line on this machine. The page is long (about 950 elements), and style and layout account for most of the main-thread time.
- Paragraphs no longer use `text-wrap: pretty`. It cost about 300 ms of blocking time, and headings still use `balance`.
