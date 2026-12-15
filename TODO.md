# TODO before publishing

Each item below shows on the site as a dashed **TODO** tag until you fill it in. All copy lives in `content/content.ts`, and links are in the `links` object at the top of that file.

## Links and files

| # | What | Where it shows | How to fix it |
| --- | --- | --- | --- |
| 1 | Your email | Closing "Email me". It is also the recipient of the "Send me a messy idea" panel, which opens mail with no recipient until this is set. | Set `links.email`. |
| 2 | LinkedIn | Closing "LinkedIn" button, and `sameAs` in the JSON-LD | Set `links.linkedin`. |
| 3 | Medium posts | 05 Read my thoughts (the Writing section) | Done. The section reads your 3 latest posts from Medium's feed and checks for new ones every 6 hours. Some networks (your college wifi) block Medium for servers, so `writing.posts` keeps a backup copy of the latest 3 that shows when the feed can't be reached. Refresh it now and then by copying newer posts in. |
| 3b | Outside work photos | 04 Outside work, every card | All seven cards use a 16:9 crop of the UX session photo for now. Cards are 16:9, so landscape photos work best. Put each card's photo in `public/outside/` and set that card's `image` in `outside.items` (and `focus` to move the crop, e.g. `"30% 50%"`). |
| 4 | SitesforUX `[Live link]` | Case files 02, under the browser frame | Set `links.sitesforux`. The tag becomes a "Live link" button, and the frame switches to a live preview of the site. The preview only works if the site allows embedding. |
| 5 | `public/cv.pdf` | Closing "Download my CV" | Replace the placeholder file and keep the name. |
| 5b | Hero photo | Hero, the portrait in front of your name | Done. It uses `public/harshit-cutout.png`, a copy of your `harshit.png` trimmed to you. To change the photo, save a new PNG with a transparent background and the bottom cut straight across, trim it to the person, and point `hero.photo.src` at it. If its shape differs from 623 by 887, change `aspect-ratio` on `.hero-figure` in `app/globals.css`. |
| 5c | Profiles for @iuxerharshit, and the footer sign-off | Footer (to be redesigned) and search data | Send the links of every profile that uses the handle. They go in `links` in `content.ts`, feed the JSON-LD `sameAs` list, and sit beside a large "@iuxerharshit" sign-off in the redesigned footer. The handle and its meaning are in `site.handle` and `site.handleMeaning`. |
| 6 | Live site URL | Canonical URL, OG image, sitemap, robots, JSON-LD | In Vercel, open Settings, then Environment Variables, and add `NEXT_PUBLIC_SITE_URL`. Until then the default is `https://harshitgoyal.vercel.app`. |

## Placeholders from the doc

| # | What | Where it shows | How to fix it |
| --- | --- | --- | --- |
| 7 | `[X]` countries | Case files 02: the green outcome line and Decision 1 | Put the real number in both `cases.sitesforux.outcome` and `cases.sitesforux.decisions[0].text`. Or delete the sentence and pick another outcome line. |
| 8 | `[2 or 3 screenshots, if allowed]` | Case files 01, the right half (the platform) | Confirm with QuibbleAI first. Then put the images in `public/` and replace the wireframe in `components/cases/visuals/AgentPlatform.tsx` with `<Image>` tags. |
| 8b | Platform copy | Case files 01, right half | Check the new wording in `cases.quibble.platform`: a lead line (`lead`) and three steps (`steps`: Research, Design, Review). It says you designed a new platform for creating AI voice agents rather than redesigning one, and keeps the doc's lines about rival platforms, screen-by-screen design and founder reviews. |
| 9 | Dates | Experience timeline: the hackathon, Wooloka, Uniflik and QuibbleAI | Fill in the four `when` values in `experience.nodes`. |
| 11 | `[confirm]` off-screen interests | 04 Outside work, the line under the cards | Check the list in `outside.offScreen`, then remove ` [confirm]`. |

## Decisions the doc leaves to you

| # | What | Notes |
| --- | --- | --- |
| 13 | Naming Hotelogix | It is named in Case files 01, Brief. If QuibbleAI prefers, change "Hotelogix’s system" to "a hospitality software partner’s system" in `cases.quibble.hotel.fields[0].text`. |
| 14 | "When I’m deep in work I disappear. Ask my friends." | Honest scan, Weaknesses. Keep it only if you are comfortable with a recruiter reading it. |
| 15 | A real line of feedback under the hero | The doc suggests one if a founder or teammate gives you a line. Nothing was written for you. |

## Choices made while building, worth a look

These use your doc's words, but someone had to choose them.

- **Green outcome lines.** SitesforUX, Uniflik and the hotel half of QuibbleAI each have one, lifted from that case's own copy, so it appears twice on the page. The platform half has none, because the doc gives no result for it. Edit them in `cases.sitesforux.outcome`, `cases.uniflik.outcome` and `cases.quibble.hotel.outcome`.
- **QuibbleAI intro and roles.** The intro under the QuibbleAI title is the line from your Story. The roles ("Designer to product work", "Partner integrations and demos", "Designer") come from the Experience section and the old case files. Edit them in `cases.quibble`.
- **Role and Tools labels.** Edit them in `cases.*.role` and `cases.*.tools`. The QuibbleAI panel shows no tools, because the doc names none.
- **Experience.** The large statement reuses the hero sub line, "Three startups, one CEO demo and a product of my own so far." Some sentences were shortened so they stand alone. Edit them in `experience`.
- **What you actually get.** A bento of four tiles: rows 1, 2, 3 and 5 from the doc ("I demo instead of pitching" was dropped). Edit them in `value.rows`.
- **Outside work cards.** Each card is one sentence of the doc's Outside work paragraph, with a short title on top. Two use facts from Proof: "120+ people" on the UX session card and the "10+ workshops" card. Edit them in `outside.items`.
- **Hero.** The layout follows a reference you shared: your name huge across the middle behind the portrait, cursor tags around it, the headline bottom left and the two buttons stacked bottom right. The hero is on paper (light) so it stands apart from the dark page, and the photo is always in colour. The greeting "Hi, I’m Harshit" replaces "I’m Harshit." at the start of the sub line. The cursor tags are the four verbs of the sub line. The intro build's agent names, pill wording and frame labels are in `hero.build`. Edit the rest in `hero.greeting` and `hero.cursors`.
- **Read my thoughts.** The heading, intro line ("I write on Medium. These are my latest posts, pulled straight from there.") and button labels were written for this section. Edit them in `writing`.
- **Labels on the illustrations.** "Illustration of the booking flow", the step names, "Illustration of the platform" and "Drag" are UI labels, not doc copy. The platform wireframe is deliberately unlabelled, so it claims nothing about the real screens.
