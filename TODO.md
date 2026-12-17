# TODO before publishing

Each item below shows on the site as a dashed **TODO** tag until you fill it in. All copy lives in `content/content.ts`, and links are in the `links` object at the top of that file.

## Links and files

| # | What | Where it shows | How to fix it |
| --- | --- | --- | --- |
| 3 | Medium posts | 05 Writing | Done. The section reads your 3 latest posts from Medium's feed and checks for new ones every 6 hours. Some networks (your college wifi) block Medium for servers, so `writing.posts` keeps a backup copy of the latest 3 that shows when the feed can't be reached. Refresh it now and then by copying newer posts in. |
| 3b | More photos | 04 Meanwhile, off the clock | Eleven photos and a clip for now. Drop more into `public/outside/`, any shape; see the README for naming. |
| 3c | Roles and committees | 04 Meanwhile, off the clock | Add the PRISM join date if you want one; it says "Now". Roles live in `outside.roles.items` in `content/content.ts`. |
| 5 | `public/cv.pdf` | Closing "Download my CV" | Replace the placeholder file and keep the name. |
| 5b | Hero photo | Hero, the portrait in front of your name | Done. It uses `public/harshit-cutout.png`, a copy of your `harshit.png` trimmed to you. To change the photo, save a new PNG with a transparent background and the bottom cut straight across, trim it to the person, and point `hero.photo.src` at it. If its shape differs from 623 by 887, change `aspect-ratio` on `.hero-figure` in `app/globals.css`. |
| 5c | Profiles for @iuxerharshit, and the footer sign-off | Footer (to be redesigned) and search data | Send the links of every profile that uses the handle. They go in `links` in `content.ts`, feed the JSON-LD `sameAs` list, and sit beside a large "@iuxerharshit" sign-off in the redesigned footer. The handle and its meaning are in `site.handle` and `site.handleMeaning`. |
| 6 | Live site URL | Canonical URL, OG image, sitemap, robots, JSON-LD | Now follows the main domain in Vercel by itself. `harshitgoyal.vercel.app` belongs to someone else, so if `NEXT_PUBLIC_SITE_URL` is set to it in Vercel, delete it. |
| 7 | Google Search Console | Search results | Add the site, paste the code into `site.googleVerification` in `content.ts`, deploy, verify and submit `sitemap.xml`. |

## Placeholders from the doc

| # | What | Where it shows | How to fix it |
| --- | --- | --- | --- |
| 8 | QuibbleAI screenshots | Case files 01, the right half (the platform) | Added. Confirm QuibbleAI is fine with them being public. They are in `public/quibbleai`, and the steps and close-ups are in `platform.tour` in `content/content.ts`. |

## Decisions the doc leaves to you

| # | What | Notes |
| --- | --- | --- |
| 14 | "When I’m deep in work I disappear. Ask my friends." | Honest scan, Weaknesses. Keep it only if you are comfortable with a recruiter reading it. |
| 15 | A real line of feedback under the hero | The doc suggests one if a founder or teammate gives you a line. Nothing was written for you. |

## Choices made while building, worth a look

The facts are from your doc. The wording and layout were chosen for you.

- **Storytelling copy.** The page runs as a story: the results (Spoilers first), the messes behind them (Case files), how you got here (Experience as a short timeline, with the longer Story section before the close), then the visitor’s own mess. Two lines are our reading of your story, so check them: “None of this was the plan.” in `experience.statement` and the hackathon text in `experience.nodes`.
- **My part and Tools labels.** Edit them in `cases.*.role` and `cases.*.tools`. “My part” says what you did instead of a job title.
- **Working with me.** A bento of four tiles: rows 1, 2, 3 and 5 from the doc. Edit them in `value.rows`.
- **Hero.** The layout follows a reference you shared: your name huge across the middle behind the portrait, cursor tags around it, the headline bottom left and the two buttons stacked bottom right. The hero is on paper (light) so it stands apart from the dark page, and the photo is always in colour. The greeting "Hi, I’m Harshit" replaces "I’m Harshit." at the start of the sub line. The cursor tags are the four verbs of the sub line. The intro build's agent names, pill wording and frame labels are in `hero.build`. Edit the rest in `hero.greeting` and `hero.cursors`.
- **What I write about.** The heading, intro line and button labels were written for this section. Edit them in `writing`.
- **The booking call script.** Written for the site, not taken from the real agent. The voice is an AI voice (Kokoro, Apache 2.0 licence), saved as clips in `public/voice`: changing a line means making its clip again. Check the wording and the order of the questions, and that QuibbleAI is fine with it. It lives in `cases.quibble.hotel.call` in `content/content.ts`.
- **Labels on the illustrations.** "Illustration of a booking call", the step names, the steps of the platform tour, "Illustration of about 20 days in Figma", its panel names and "Drag" are UI labels, not doc copy.
