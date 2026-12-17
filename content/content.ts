/*
  Every word on the site lives here. The facts come from content.md, retold as a story: each part
  starts with a mess, shows the call I made, and leads into the next. Keep claims to those facts.
  Anything in [square brackets] renders as a TODO chip until you replace it.
  Leave a link as "" to show a TODO chip in its place.
*/

/** A marketing class concept and how its section uses it. Shown by the section's pin and on /report. */
export type ClassNote = { concept: string; how: string };

export type Field = { label: string; text: string };

export const links = {
  email: "iuxerharshit@gmail.com",
  linkedin: "https://www.linkedin.com/in/iuxerharshit",
  medium: "https://medium.com/@iuxerharshit",
  sitesforux: "https://sitesforuxv2.vercel.app",
  cv: "/cv.pdf",
};

export const site = {
  name: "Harshit Goyal",
  /**
   * The online identity and personal brand: UI, UX, "er" for the one who does it, and Harshit.
   * Shown in the nav and as the owner's cursor in the hero, and given to search engines as another
   * name for Harshit Goyal. The footer sign-off and profile links come with the footer redesign.
   */
  handle: "iuxerharshit",
  handleMeaning: "UI, UX, er (the one who designs) and Harshit",
  /** What people search for. Also the job title in the search data and the line on the share image. */
  role: "Product designer and builder",
  /**
   * The title and description Google shows, and the footer. Keep the title under 60 characters and the
   * description under 160. "IMT Ghaziabad" sets you apart from other people called Harshit Goyal.
   */
  title: "Harshit Goyal | Product Designer & Builder, IMT Ghaziabad",
  description:
    "I’m Harshit Goyal (iuxerharshit), a product designer and builder. I design AI voice agents, apps and platforms. Open to summer 2027 product internships.",
  /** Subjects for the search data. Only things the page backs up. */
  topics: ["Product design", "UI/UX design", "Product management", "AI voice agents", "Platform design", "Figma", "Next.js", "Developer handoff"],
  /**
   * The address search engines are told is the real one. Vercel fills in the project's main domain by itself,
   * so a new domain needs no change here. NEXT_PUBLIC_SITE_URL overrides it.
   */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://iuxerharshit.vercel.app"),
  /** Google Search Console, "HTML tag" method: paste only the code from content="..." here */
  googleVerification: "iEFd9zBE2QwerHwr7Ft8UdwbbILnyFkQHdBVZK1zaNo",
};

export const hero = {
  id: "top",
  headline: {
    rough: "Give me a messy idea.",
    resolved: "I’ll turn it into a product.",
  },
  /** The small line above the headline. The sub below no longer repeats the name. */
  greeting: "Hi, I’m Harshit Goyal",
  /** Set huge behind the portrait. Decorative: the h1 is the headline. */
  name: "Harshit",
  sub: "I’m a product designer who scopes, builds and ships. I’ve worked with three startups. Now at IMT Ghaziabad, looking for a summer internship in product, platform or digital.",
  /**
   * The portrait in front of the name: a PNG with the background removed, trimmed to the person, so
   * the name shows around you. For a normal photo instead, set cutout to false and its edges fade.
   * hoverSrc fades in on hover. It is cropped so the face lines up with src: same height, with room
   * for the wider shoulders at each side (see .hero-photo-alt). Set it to "" for no hover.
   */
  photo: {
    src: "/harshit-cutout.png",
    hoverSrc: "/harshit-blazer.webp",
    alt: "Harshit Goyal, product designer and builder",
    cutout: true,
    placeholder: "Your photo",
  },
  /** Multiplayer-style cursor tags floating around the portrait: the four verbs of the sub line. */
  cursors: ["Scope it", "Design it", "Build it", "Ship it"],
  /**
   * The intro builds the hero like a shared design file: agent cursors, named after their job, join,
   * drag guides and frames over the layout and put each part in place. The pill counts them.
   */
  build: {
    agents: ["Grid", "Type", "Layout", "Spacing", "Colour", "Scope", "Align", "QA", "Name", "Photo", "Copy", "Buttons"],
    /** The pill's first line: the owner opens the file before the agents join */
    opened: "opened the file",
    joining: "Agents joining…",
    agentsUnit: "agents",
    layersUnit: "layers",
    layers: 48,
    frames: { name: "Name", portrait: "Portrait", intro: "Intro", actions: "Buttons" },
  },
  /** The Share button of the design file, and the one ask of the whole page */
  primaryCta: "Share a messy idea",
  secondaryCta: "See what I’ve built",
  status: [
    { label: "Now", text: "PGDM, IMT Ghaziabad (2026 to 2028)." },
    { label: "Open to", text: "Summer internship 2027." },
  ] satisfies Field[],
  /** Competency titles for the marquee, from the brief. */
  marquee: [
    "Start messy, end useful",
    "Core first, edges later",
    "Fluent in both rooms",
    "One person, whole build",
    "Fewer steps for the user",
    "Show, don’t pitch",
  ],
  note: {
    concept: "Positioning",
    how: "One sentence says who I am, what I do and what you get. Everything below it has to back that up.",
  } satisfies ClassNote,
};

export const idea = {
  label: "Type the messy version",
  submit: "Send it",
  close: "Close",
  subject: "A messy idea",
};

export const segments = {
  id: "for-you",
  heading: "Sound familiar?",
  /** Margin labels are from the brief; each matches the segment beside it. */
  items: [
    {
      label: "For recruiters",
      lead: "You’re hiring for product, platform or digital roles.",
      body: "You’ve got a stack of CVs that all say “passionate”. This one comes with a hotel booking agent that worked, a site you can use right now, and a story about a CEO demo.",
      /** Rendered as a link to the case files, right after the body. */
      link: "Start with the case files.",
    },
    {
      label: "For founders",
      lead: "You’ve got half an idea and it won’t leave you alone.",
      body: "Tell it to me badly, that’s fine. I’ll help you find the part worth building first, then build it.",
    },
    {
      label: "For teams",
      lead: "There’s a deadline, and tech nobody’s touched.",
      body: "I once got an API I’d never seen and one week. I know how that week goes.",
    },
  ],
  note: {
    concept: "Segmentation",
    how: "Not everyone wants the same thing from me. So I split visitors into three segments, and each one gets its own problem and its own offer.",
  } satisfies ClassNote,
};

export const value = {
  id: "what-you-get",
  heading: "Working with me",
  labels: { does: "What I do", means: "What it means for you" },
  /** Each tile: what I do (the feature), then what it means for you (the benefit). */
  rows: [
    { does: "I scope before I build", means: "The core works first, not a half-built everything" },
    { does: "I design in Figma and build in Next.js", means: "Fewer handoffs, fewer “that’s not what I meant”" },
    {
      does: "I read the technical docs and explain them in plain English",
      means: "Your engineers and your boss both hear what they need",
    },
    { does: "I set things up so users do less", means: "Fewer steps, fewer people dropping off" },
  ],
  note: {
    concept: "Features vs benefits",
    how: "The small line in each tile is the feature, what I do. The big line is the benefit, why you should care.",
  } satisfies ClassNote,
};

export const proof = {
  id: "proof",
  heading: "Spoilers first",
  /** Closes the section and opens the case files. */
  next: "That’s how it ends. Here’s how it started.",
  items: [
    { before: "", figure: "1", after: "week", caption: "from unfamiliar docs to a live demo for a CEO" },
    { before: "About", figure: "20", after: "days", caption: "to design a whole platform and hand it to developers" },
    { before: "", figure: "120+", after: "", caption: "people at my college’s first offline UX session" },
    { before: "", figure: "10+", after: "", caption: "workshops hosted for students" },
    { before: "", figure: "3", after: "", caption: "startups I’ve worked with" },
  ],
  note: {
    concept: "Reasons to believe",
    how: "A promise needs evidence. So right after the headline, every claim comes with a number next to it.",
  } satisfies ClassNote,
};

/**
 * One case file panel, kept to a single screen: the name, the result, then a sentence or two.
 * The full stories are in content.md, ready for the separate case pages.
 */
export type CaseMeta = { title: string; outcome: string; body: string; role: string; tools?: string };

/** The QuibbleAI case: one panel, split into the integration week and the platform design. */
const quibble = {
  title: "QuibbleAI",
  role: "Designer to product work",
  hotel: {
    title: "One week, and a CEO watching",
    role: "Partner integrations and demos",
    outcome: "The AI voice agent completed hotel bookings from start to finish, and the demo went through.",
    body: "The docs were in a format I’d never used. So the plan was simple: one flawless booking first, the rare cases later.",
    /**
     * The call visitors can take. An illustration: the script is written here, not recorded from the
     * product. `say` is what the visitor says and `value` fills the step. The agent's lines are clips in
     * public/voice, made with the open voice model Kokoro (af_heart). Change a line and its clip together.
     */
    call: {
      label: "Illustration of a booking call",
      ringing: "Incoming call",
      intro: "Pick up. You’re the guest.",
      pickUp: "Pick up the call",
      agent: "Agent",
      you: "You",
      yourTurn: "Your turn, say",
      ended: "Call ended",
      hangUp: "Hang up",
      callAgain: "Call again",
      soundOn: "Sound on",
      soundOff: "Sound off",
      turns: [
        {
          step: "Dates",
          ask: { text: "Hi, thanks for calling. When would you like to stay?", clip: "/voice/dates.aac" },
          replies: [
            { say: "This Friday", value: "Friday" },
            { say: "Next Monday", value: "Monday" },
          ],
        },
        {
          step: "Guests",
          ask: { text: "Lovely. How many of you?", clip: "/voice/guests.aac" },
          replies: [
            { say: "Just me", value: "One" },
            { say: "Two of us", value: "Two" },
          ],
        },
        {
          step: "Room",
          ask: { text: "I have a double or a suite. Which one?", clip: "/voice/room.aac" },
          replies: [
            { say: "The double", value: "Double" },
            { say: "The suite", value: "Suite" },
          ],
        },
        {
          step: "Details",
          ask: { text: "And what name shall I put it under?", clip: "/voice/details.aac" },
          replies: [
            { say: "Harshit", value: "Harshit" },
            { say: "The CEO", value: "The CEO" },
          ],
        },
        {
          step: "Confirm",
          ask: { text: "Perfect, that’s everything I need. Shall I book it?", clip: "/voice/confirm.aac" },
          replies: [
            { say: "Yes, book it", value: "Booked" },
            { say: "Wait, start again", value: "", again: true },
          ],
        },
      ],
      goodbye: { text: "You’re booked. Enjoy your stay.", clip: "/voice/goodbye.aac" },
      outro: "One booking, start to finish.",
    },
  },
  platform: {
    title: "The blank page",
    role: "Platform design",
    outcome: "A new platform for AI voice agents, from the ground up.",
    body: "There was no old version to fix. I studied the rivals, drew it screen by screen and took every round back to the founders.",
    /** Real screens. `focus` is where the camera ends up: left, top and width, as parts of the whole image. */
    tour: {
      label: "Screens from the agent platform",
      screens: [
        {
          step: "Log in",
          src: "/quibbleai/login.webp",
          width: 2000,
          height: 1114,
          alt: "The login page, next to the line “The Next-Gen Restaurant Voice OS”",
          focus: { x: 0.52, y: 0.05, width: 0.46 },
        },
        {
          step: "Pick an agent",
          src: "/quibbleai/agents.webp",
          width: 2000,
          height: 1297,
          alt: "Creating a new agent: food ordering, reservations or general queries",
          focus: { x: 0.18, y: 0.34, width: 0.54 },
        },
        {
          step: "Tune it",
          src: "/quibbleai/configure.webp",
          width: 1440,
          height: 1131,
          alt: "An agent’s settings: model, language, voice, speed, and sliders for emotions such as positivity and curiosity",
          focus: { x: 0.625, y: 0.665, width: 0.375 },
        },
      ],
    },
  },
};

export const cases = {
  id: "case-files",
  label: "Case files",
  heading: "It always starts messy.",
  fields: { role: "My part", tools: "Tools" },
  quibble,
  sitesforux: {
    title: "SitesforUX",
    outcome: "Interest came from 7 countries.",
    body: "Good UI/UX design resources were everywhere, but nobody kept them in order. So I did.",
    role: "All of it",
    tools: "Next.js, AI tools, a spreadsheet",
    /**
     * The live site is links.sitesforux. It doesn't allow itself inside other pages (X-Frame-Options), so the
     * window shows `still`, a picture of the page taken on 17 Dec 2026. Once the site allows it, set still to
     * null and the real site loads in the window again.
     */
    preview: {
      link: "Live link",
      open: "Open the site",
      /** Read out for the picture, and used in the search data */
      about: "SitesforUX, a curated library of UI/UX design resources and tools",
      browse: "Browse it here",
      loading: "Loading the live site",
      still: { src: "/sitesforux.webp", width: 1600, height: 6830 } as { src: string; width: number; height: number } | null,
    },
  },
  uniflik: {
    title: "Uniflik",
    outcome: "Designed and handed to developers in about 20 days.",
    body: "I cut rework with Figma auto layout, ran the developer handoff and tested before launch.",
    role: "Design, handoff and QA",
    tools: "Figma, Confluence",
    /** The Figma scene. The stages are the doc's, in its order; the screens are blank on purpose. */
    canvas: {
      label: "Illustration of about 20 days in Figma",
      days: 20,
      stages: ["Mid-fidelity", "Auto layout", "Production-ready", "Handoff and QA"],
      you: "Harshit",
      dev: "Developer",
      ready: "Ready for dev",
      panels: {
        layers: "Layers",
        screen: "Screen",
        parts: ["Title", "Image", "Card", "Card", "Row", "Button"],
        layout: "Auto layout",
        gap: "Gap",
        fill: "Fill",
      },
    },
  },
  note: {
    concept: "Storytelling",
    how: "Every case goes from the mess to the result, because people remember stories and skim lists. SitesforUX also shows a product life cycle, from first version to relaunch.",
  } satisfies ClassNote,
};

/** The timeline, one or two lines per stop. The Story section has the longer version. */
export const experience = {
  id: "experience",
  heading: "How I got here",
  statement: "None of this was the plan.",
  nodes: [
    {
      title: "Hack the League hackathon",
      note: "Co-organiser and designer",
      when: "Sep 2021 to May 2024",
      text: "For 2 seasons I co-organised it and designed for it. The design part just clicked, and I knew I wanted to be a product designer.",
    },
    {
      title: "Wooloka (Testwin and UMLA)",
      when: "Aug 2023 to Nov 2023",
      text: "I spent about a year and a half teaching myself. By my 7th semester it wasn’t practice anymore. I was at a startup, shipping apps.",
    },
    {
      title: "Uniflik",
      when: "Dec 2023 to Jul 2024",
      text: "Then I got the whole thing to design. About 20 days, one platform, and a stand-up every morning.",
    },
    {
      title: "QuibbleAI",
      when: "Jan 2025 to Jun 2025",
      text: "I joined to design. Then came a partner’s API, then the demos, then the backlog. Somewhere in there, the job outgrew the title.",
    },
    {
      title: "IMT Ghaziabad",
      note: "PGDM",
      when: "2026 to 2028",
      text: "I knew how to make things. I wanted to understand the business behind them, so I went back to class.",
    },
  ] as { title: string; note?: string; when: string; text: string }[],
};

/** A position or committee, shown as an event pass. `foot` is the small line at the bottom: dates, or "Now".
    `logo` is a file in public/logos. */
export type Role = { org: string; role: string; foot: string; logo: string; now?: boolean };

/* The photos aren't listed here: every image in public/outside shows on its own (lib/outsidePhotos.ts) */
export const outside = {
  id: "outside-work",
  heading: "Meanwhile, off the clock",
  photosLabel: "Photos from outside work",
  roles: {
    heading: "Positions of responsibility",
    items: [
      { org: "PRISM", role: "Junior member, IMT Ghaziabad", foot: "Now", logo: "prism.webp", now: true },
      { org: "Hack the League", role: "Co-organiser and designer, 2 seasons", foot: "2021 to 2024", logo: "hack-the-league.webp" },
      { org: "CodeChef JU Chapter", role: "Events lead", foot: "2022 to 2023", logo: "codechef.webp" },
      { org: "Google Crowdsource", role: "Jaipur community lead", foot: "Influencer", logo: "google-crowdsource.webp" },
    ] as Role[],
  },
  /** Each interest is its own small scene in components/interests */
  interests: {
    heading: "Off screen",
    items: { anime: "Anime", geopolitics: "Geopolitics", f1: "Formula 1", esports: "E-sports" },
    more: { anime: "One Piece", animeAlt: "Someone in a cape and horned helmet facing a huge glowing mural, from One Piece", geopolitics: "New Delhi to", f1: "Lewis Hamilton" },
    /** Capitals the map draws a route to, in order. A new one needs its place in WorldMap.tsx. */
    routes: ["Washington", "Brussels", "Moscow", "Beijing", "Canberra"],
    game: { target: "Hit the target", start: "Hit the dot", hit: "hit", hits: "hits", again: "Again?" },
  },
};

/** A Medium post, as read from the feed or typed into `writing.posts` by hand. */
export type Post = { title: string; url: string; date: string; excerpt: string; image?: string; minutes?: number };

export const writing = {
  id: "writing",
  heading: "What I write about",
  intro: "Mostly AI, product and design. These are my latest posts on Medium.",
  /** Replaces the intro if the feed can't be reached and no posts are listed by hand. */
  unavailable: "I write on Medium. My latest posts are all there.",
  read: "Read",
  all: "All posts on Medium",
  minutes: "min read",
  /** How many posts to show. */
  limit: 3,
  /** Shown while links.medium is empty. */
  placeholder: { title: "[post title]", excerpt: "[first lines of the post]" },
  /**
   * A backup copy of the latest posts, saved from the feed on 10 Dec 2026. The live Medium feed of
   * links.medium always comes first; these show only when Medium can't be reached (some networks block it).
   */
  posts: [
    {
      title: "The AI Product Sense Shift Every PM Needs to Make Now",
      url: "https://medium.com/design-bootcamp/the-ai-product-sense-shift-every-pm-needs-to-make-now-c45531e069f4",
      date: "2026-11-28T10:03:43.000Z",
      excerpt:
        "Let’s say you’re a Product Manager, and your team comes to you with an exciting new feature idea. An AI-powered assistant that answers customer queries, recommends…",
      image: "https://cdn-images-1.medium.com/max/1024/1*rzmiKHXiKG7GTlYg55oYtA.png",
      minutes: 6,
    },
    {
      title: "Engineering Isn’t the Bottleneck Anymore. So Who Is?",
      url: "https://medium.com/@iuxerharshit/engineering-isnt-the-bottleneck-anymore-so-who-is-c28bc0a6e6f9",
      date: "2026-11-19T15:29:07.000Z",
      excerpt:
        "Engineering managers raising their hands to ask for more work. That’s what started happening on Jefferson Rabb’s teams in early 2026. Rabb is the CPO at Business…",
      image: "https://cdn-images-1.medium.com/max/1024/1*dSfJYGFMRkHnwmJpYVFvHQ.png",
      minutes: 2,
    },
    {
      title: "Your AI Builds Fast. It Just Has No Idea What Good Looks Like.",
      url: "https://medium.com/design-bootcamp/your-ai-builds-fast-it-just-has-no-idea-what-good-looks-like-bd1897f6a5e1",
      date: "2026-04-29T17:25:35.000Z",
      excerpt:
        "That’s not an insult. That’s just the reality of vibecoding. You describe a component, AI spits it out in seconds. Clean enough-> Functional enough -> Shipped. And then…",
      image: "https://cdn-images-1.medium.com/max/1024/1*DMb7D_easVIP-TXCdRT3IQ.png",
      minutes: 4,
    },
  ] as Post[],
};

export const map = {
  id: "where-i-sit",
  heading: "The seat I’m after",
  axisX: "explains the business",
  axisY: "builds the thing",
  low: "low",
  high: "high",
  regions: {
    topLeft: { name: "engineers", note: "build well, explain less" },
    bottomRight: { name: "most MBA profiles", note: "explain well, build less" },
    middle: { name: "designers", note: "" },
    topRight: { name: "me", note: "the spot I’m aiming for. I build it and I can say why it matters." },
  },
  caption:
    "Some people can build it. Some can explain it to the person signing the cheque. I want to do both.",
  note: {
    concept: "Perceptual map",
    how: "I plotted people on two things, building and explaining. The empty corner is where I want to be.",
  } satisfies ClassNote,
};

export const scan = {
  id: "honest-scan",
  heading: "The honest scan",
  items: [
    {
      label: "Strengths",
      text: "I take a vague brief to a working demo. I can design, build and explain. I’m calm when the deadline is real.",
    },
    {
      label: "Weaknesses",
      text: "I have less full-time experience than someone with five more years. When I’m deep in work I disappear. Ask my friends.",
    },
    {
      label: "Opportunities",
      text: "The push for AI in hospitality and tourism fits what I’ve built. Voice AI for hotels is a short walk from my last job.",
    },
    {
      label: "Threats",
      text: "AI tools make building cheaper for everyone. So my edge has to be deciding what to build and why, not just building it.",
    },
  ] satisfies Field[],
  note: {
    concept: "SWOT",
    how: "The same four boxes used on companies, pointed at me. Weaknesses included.",
  } satisfies ClassNote,
};

export const story = {
  id: "story",
  heading: "Story",
  /** Pull quote, lifted from the first paragraph. */
  pull: "deciding how a product works for the person using it.",
  paragraphs: [
    "I was an engineering student when a design task at Hack the League showed me what I actually liked: deciding how a product works for the person using it. I spent about a year and a half teaching myself design, then started working with startups from my 7th semester. I shipped apps at Wooloka (Testwin and UMLA), then designed a whole platform at Uniflik.",
    "At QuibbleAI I joined as a designer and kept picking up more: partner integrations, demos, the backlog, the plan to let clients configure their own agents. By then I was doing product work and wanted the business skills to do it properly. That’s why I’m at IMT.",
  ],
  note: {
    concept: "Brand story",
    how: "Brands have an origin story, so here is mine: where it started, what changed and why I’m here now.",
  } satisfies ClassNote,
};

export const closing = {
  id: "contact",
  headline: "Got a messy idea? Send it over.",
  line: "One line is enough to start. I’m looking for a summer 2027 internship in product management, platform or digital roles.",
  /** The same ask, for the search data */
  seeking: "Summer 2027 internship in product management, platform or digital roles",
  buttons: { email: "Email me", linkedin: "LinkedIn", medium: "Medium", cv: "Download my CV" },
  note: {
    concept: "Call to action",
    how: "One ask, in the same words from the top of the page to the bottom, so the next step is always clear.",
  } satisfies ClassNote,
};

/** A case file's place on the page, for links straight to it */
export const caseId = (title: string) => title.toLowerCase();

/** The page as a design file: its name, the panel, the statuses a frame goes through, and whose cursors are in it. */
export const file = {
  name: "Portfolio",
  layers: "Layers",
  statuses: ["Draft", "In review", "Ready for dev", "Shipped"],
  shipped: "shipped",
  you: "You",
  owner: "Harshit",
} as const;

/** `board` marks the sections drawn as a FigJam board; the rest are frames */
type FrameInfo = { id: string; name: string; board?: boolean; children?: { id: string; name: string }[] };

/** Every section in page order. The tags, the layers panel, the top bar and /report take names and numbers from here. */
export const frames: FrameInfo[] = [
  { id: hero.id, name: "Hero" },
  { id: proof.id, name: "Proof" },
  {
    id: cases.id,
    name: cases.label,
    board: true,
    children: [cases.quibble, cases.sitesforux, cases.uniflik].map(({ title }) => ({ id: caseId(title), name: title })),
  },
  { id: experience.id, name: "Experience" },
  { id: outside.id, name: "Off the clock" },
  { id: writing.id, name: "Writing" },
  { id: segments.id, name: "Who it’s for", board: true },
  { id: value.id, name: "Working with me", board: true },
  { id: map.id, name: "Positioning", board: true },
  { id: scan.id, name: "Honest scan", board: true },
  { id: story.id, name: "Story" },
  { id: closing.id, name: "Contact" },
];

/** A section's number (the hero is 00) and name */
export function frameLabel(id: string) {
  const index = frames.findIndex((f) => f.id === id);
  return { num: String(index).padStart(2, "0"), name: frames[index]?.name ?? "" };
}

/** The pin on a frame, and the note it opens. */
export const classNotes = { from: "From marketing class", all: "See every concept I used" };

export const report = {
  title: "Marketing class, applied",
  /** What Google shows for /report */
  seo: {
    title: "Marketing Concepts Applied to a Portfolio Website",
    description:
      "Positioning, segmentation, SWOT, perceptual map and more: how Harshit Goyal used marketing class concepts to build a product design portfolio.",
  },
  intro: "I built this page with the concepts from my marketing class. Here’s each one, and where to see it at work.",
  journeyLabel: "Visitor journey",
  journey: [
    { stage: "attention", where: "in the hero", id: hero.id },
    { stage: "interest", where: "in the proof, value and segment sections", id: proof.id },
    { stage: "desire", where: "in the case files", id: cases.id },
    { stage: "action", where: "in the closing section", id: closing.id },
  ],
  columns: ["Concept", "Where", "How I used it"] as const,
  back: "Back to the page",
  /* In page order */
  rows: [hero, proof, cases, segments, value, map, scan, story, closing].map(({ id, note }) => {
    const { num, name } = frameLabel(id);
    return { id, note, section: `${num} ${name}` };
  }),
};

export const notFound = {
  heading: "Nothing built here yet.",
  back: "Back to the page",
};
