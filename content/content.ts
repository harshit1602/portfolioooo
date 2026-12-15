/*
  Every word on the site lives here, copied verbatim from content.md.
  Anything in [square brackets] renders as a TODO chip until you replace it.
  Leave a link as "" to show a TODO chip in its place.
*/

export type LensTag = {
  /** Shown in bold. concept + rest must read as the original lens line. */
  concept: string;
  rest: string;
};

export type Field = { label: string; text: string };

export const links = {
  email: "iuxerharshit@gmail.com",
  linkedin: "https://www.linkedin.com/in/iuxerharshit",
  medium: "https://medium.com/@iuxerharshit",
  sitesforux: "https://sitesforux.com",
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
  title: "Harshit Goyal (iuxerharshit) | I build products",
  description:
    "MBA student at IMT Ghaziabad who designs, builds and demos products. Open to UAE summer internships in product and digital roles.",
  /** Set NEXT_PUBLIC_SITE_URL in Vercel once the domain is final. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://harshitgoyal.vercel.app",
};

export const hero = {
  id: "top",
  headline: {
    rough: "Give me a messy idea.",
    resolved: "I’ll give you something you can click.",
  },
  /** The small line above the headline. The sub below no longer repeats "I’m Harshit". */
  greeting: "Hi, I’m Harshit",
  /** Set huge behind the portrait. Decorative: the h1 is the headline. */
  name: "Harshit",
  sub: "I scope it, design it, build it and demo it. Three startups, one CEO demo and a product of my own so far. Now at IMT Ghaziabad adding the business side, and looking for a UAE summer internship in product, platform or digital roles.",
  /**
   * The portrait in front of the name: a PNG with the background removed, trimmed to the person, so
   * the name shows around you. For a normal photo instead, set cutout to false and its edges fade.
   */
  photo: { src: "/harshit-cutout.png", alt: "Harshit Goyal", cutout: true, placeholder: "Your photo" },
  /** Multiplayer-style cursor tags floating around the portrait: the four verbs of the sub line. */
  cursors: ["Scope it", "Design it", "Build it", "Demo it"],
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
  primaryCta: "Send me a messy idea",
  secondaryCta: "See what I’ve built",
  status: [
    { label: "Now", text: "PGDM, IMT Ghaziabad (2026 to 2028)." },
    { label: "Open to", text: "Summer 2027, UAE." },
  ] satisfies Field[],
  /** Competency titles for the marquee, from the brief. */
  marquee: [
    "Messy in, clickable out",
    "Core first, edges later",
    "Fluent in both rooms",
    "One person, whole build",
    "Fewer steps for the user",
    "Show, don’t pitch",
  ],
  lens: {
    concept: "Positioning statement and value proposition.",
    rest: " One sentence says who you are, what you do and what the visitor gets.",
  } satisfies LensTag,
};

export const idea = {
  label: "Type the messy version",
  submit: "Send it",
  close: "Close",
  subject: "A messy idea",
};

export const segments = {
  id: "for-you",
  heading: "Not for everyone, on purpose",
  /** Margin labels are from the brief; each matches the segment beside it. */
  items: [
    {
      label: "For recruiters",
      lead: "You’re hiring for product, platform or digital roles in the UAE.",
      body: "You’ve got a stack of CVs that all say “passionate” and “results driven”. This one comes with a working hotel booking agent, a product I run myself, and a story about a CEO demo.",
      /** Rendered as a link to the case files, right after the body. */
      link: "Start with the case studies.",
    },
    {
      label: "For founders",
      lead: "You’re a founder with a half-formed idea.",
      body: "Give me the idea and I’ll hand back a flow, then a clickable prototype, before the meeting about the meeting.",
    },
    {
      label: "For teams",
      lead: "You’re a team with a deadline and tech nobody’s touched.",
      body: "I once got an API I’d never seen and one week. I know how that week goes.",
    },
  ],
  lens: {
    concept: "Segmentation, targeting and personas.",
    rest: " Each card is a segment with its own problem and offer.",
  } satisfies LensTag,
};

export const value = {
  id: "what-you-get",
  heading: "What you actually get",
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
  lens: {
    concept: "Features versus benefits.",
    rest: " The small line in each tile is what I do, the big one is why anyone should care.",
  } satisfies LensTag,
};

export const proof = {
  id: "proof",
  heading: "Proof",
  items: [
    { before: "", figure: "1", after: "week", caption: "from unfamiliar technical docs to a live demo for a CEO" },
    { before: "About", figure: "20", after: "days", caption: "to design a whole platform and hand it to developers" },
    { before: "", figure: "120+", after: "", caption: "people at the first offline UX session at my college" },
    { before: "", figure: "10+", after: "", caption: "workshops run for students" },
    { before: "", figure: "3", after: "", caption: "startups, plus a product of my own" },
  ],
  lens: {
    concept: "Reasons to believe and social proof.",
    rest: " Every claim has a number next to it.",
  } satisfies LensTag,
};

/**
 * One case file panel. The outcome is a pull quote lifted from the case's own copy,
 * and role and tools only use words that appear in the doc.
 */
export type CaseMeta = { title: string; outcome: string; role: string; tools?: string };

/** The QuibbleAI case: one panel, split into the integration week and the platform design. */
const quibble = {
  title: "QuibbleAI",
  intro:
    "I joined as a designer and kept picking up more: partner integrations, demos, the backlog, the plan to let clients configure their own agents.",
  role: "Designer to product work",
  hotel: {
    title: "The week with the hotel API",
    outcome: "The agent completed bookings from start to finish and the demo went through.",
    role: "Partner integrations and demos",
    flow: {
      label: "Illustration of the booking flow",
      steps: ["Dates", "Guests", "Room", "Details", "Confirm"],
      week: "One week",
    },
    fields: [
      {
        label: "Brief",
        text: "Build a voice agent that can book hotel rooms using Hotelogix’s system. One week. The CEO watches the demo.",
      },
      {
        label: "Catch",
        text: "The documentation was in a format I’d never used, and I had little backend experience.",
      },
      {
        label: "What I did",
        text: "I broke it down, mapped the whole booking from first question to confirmation, and walked the backend developer through the logic. Then I made sure the AI developer could plug it all in, and set up the hotel on our platform.",
      },
      { label: "The call", text: "Make the core booking flawless and leave the rare cases for later." },
      {
        label: "The script had three jobs",
        text: "collect every detail, sound like a person, and keep calls short enough to control cost.",
      },
      {
        label: "Result",
        text: "The agent completed bookings from start to finish and the demo went through. This partner was a possible door into Southeast Asia and Europe.",
      },
    ] satisfies Field[],
  },
  platform: {
    title: "A new platform for building AI voice agents",
    role: "Designer",
    lead: "This wasn’t a redesign. I designed a new platform from the ground up for creating AI voice agents.",
    steps: [
      { label: "Research", text: "I studied how rival voice AI platforms handle navigation and workflows." },
      { label: "Design", text: "I designed it screen by screen." },
      { label: "Review", text: "I checked every round with the founders." },
    ] satisfies Field[],
    frame: { label: "Illustration of the platform", name: "QuibbleAI" },
    screenshots: "[2 or 3 screenshots, if allowed]",
  },
};

export const cases = {
  id: "case-files",
  heading: "Case files",
  quibble,
  sitesforux: {
    title: "SitesforUX: the product I run myself",
    outcome: "Interest came from 7 countries.",
    role: "The product I run myself",
    tools: "Next.js, AI tools, a spreadsheet",
    preview: {
      name: "SitesforUX",
      categories: ["Assets", "Inspiration", "Resources", "Tools"],
      placeholder: "Preview until the live link is added",
    },
    insight: {
      label: "Insight",
      text: "Good design resources are scattered everywhere, and most lists are either too broad or nobody maintains them.",
    } satisfies Field,
    decisions: [
      { label: "Decision 1", text: "Ship a small MVP and watch real people use it. Interest came from 7 countries." },
      {
        label: "Decision 2",
        text: "Rebuild from scratch on Next.js instead of patching, using AI tools while I made the product calls.",
      },
      { label: "Decision 3", text: "Run the content from a spreadsheet, so updates take minutes with no developer." },
      {
        label: "Decision 4",
        text: "Organise it as Assets, Inspiration, Resources and Tools, because that’s how designers search.",
      },
    ] satisfies Field[],
    liveLink: "[Live link]",
  },
  uniflik: {
    title: "Uniflik: a whole platform in about 20 days",
    outcome: "We tested them and made more of the winners to bring down customer acquisition cost.",
    role: "Designer",
    tools: "Figma, Confluence",
    strip: {
      label: "Illustration of about 20 days",
      days: 20,
      beats: ["Daily stand-up", "Auto layout", "Handoff", "QA", "Creatives"],
    },
    body: "Mid-fidelity designs to production-ready, with a stand-up every morning with the founders and developers. I introduced Figma auto layout to cut rework, handled the developer handoff, and ran pre-launch QA with the PM, logging bugs in Confluence. I researched loan and credit card options across banks and NBFCs for the study abroad content, and designed ad creatives with the CEO. We tested them and made more of the winners to bring down customer acquisition cost. I also cut Instagram reels from the company podcast.",
  },
  lens: {
    concept: "Case-based storytelling",
    rest: ", the product life cycle (MVP to relaunch), and customer insight.",
  } satisfies LensTag,
};

/**
 * The timeline is built from the Story and case copy, trimmed to sentences that stand alone.
 * Dates are not in the doc yet, so they show as TODO chips.
 */
export const experience = {
  id: "experience",
  heading: "Experience",
  statement: "Three startups, one CEO demo and a product of my own so far.",
  nodes: [
    {
      title: "The hackathon design task",
      note: "Co-organiser and designer",
      when: "Sep 2021 to May 2024",
      lines: [
        "I was an engineering student when a hackathon design task showed me what I actually liked: deciding how a product works for the person using it.",
        "I spent about a year and a half teaching myself design.",
      ],
    },
    {
      title: "Wooloka (Testwin and UMLA)",
      when: "Aug 2023 to Nov 2023",
      lines: ["I started working with startups from my 7th semester.", "I shipped apps at Wooloka (Testwin and UMLA)."],
    },
    {
      title: "Uniflik",
      when: "Dec 2023 to Jul 2024",
      lines: [
        "About 20 days to design a whole platform and hand it to developers.",
        "I introduced Figma auto layout to cut rework, handled the developer handoff, and ran pre-launch QA with the PM, logging bugs in Confluence.",
      ],
    },
    {
      title: "QuibbleAI",
      note: "Designer to product work",
      when: "Jan 2025 to Jun 2025",
      lines: [
        "I joined as a designer and kept picking up more: partner integrations, demos, the backlog, the plan to let clients configure their own agents.",
        "1 week from unfamiliar technical docs to a live demo for a CEO.",
      ],
    },
    {
      title: "IMT Ghaziabad",
      note: "PGDM",
      when: "2026 to 2028",
      lines: [
        "By then I was doing product work and wanted the business skills to do it properly. That’s why I’m at IMT.",
        "Now at IMT Ghaziabad adding the business side.",
      ],
    },
  ] as { title: string; note?: string; when: string; lines: string[] }[],
};

/** One Outside work card. `image` is a file in public/outside/. */
export type OutsideItem = { title: string; text: string; image: string; focus?: string };

/* Every card uses a portrait crop of the UX session photo until the real ones are added: put each
   photo in public/outside/ and point its card's `image` at it (`focus` moves the crop). Portrait or
   square photos look sharpest. Card text is the doc's Outside work paragraph, one sentence each. */
const OUTSIDE_PHOTO = { image: "/outside/ux-session-wide.jpg", focus: "50% 50%" };

export const outside = {
  id: "outside-work",
  heading: "Outside work",
  items: [
    {
      title: "Google Crowdsource, Jaipur",
      text: "I led the Jaipur community for Google Crowdsource and earned the Influencer tier for community building.",
      ...OUTSIDE_PHOTO,
    },
    {
      title: "My college’s first offline UX session",
      text: "I ran my college’s first offline UX session, with 120+ people in the room.",
      ...OUTSIDE_PHOTO,
    },
    {
      title: "Google learning programme pilot",
      text: "I was on the team when the university was picked as a South Asia pilot for the Google learning programme.",
      ...OUTSIDE_PHOTO,
    },
    { title: "Workshops for students", text: "10+ workshops run for students.", ...OUTSIDE_PHOTO },
    { title: "Hack the League", text: "I co-organised and designed Hack the League for 2 seasons.", ...OUTSIDE_PHOTO },
    { title: "IMT’s junior PRISM team", text: "I’m on IMT’s junior PRISM team.", ...OUTSIDE_PHOTO },
    { title: "MarkUp club competition", text: "Runner-up in the MarkUp club competition.", ...OUTSIDE_PHOTO },
  ] satisfies OutsideItem[] as OutsideItem[],
  offScreen: "Off screen: F1, cooking, food photography and geopolitics [confirm].",
  carousel: { label: "Outside work photos" },
};

/** A Medium post, as read from the feed or typed into `writing.posts` by hand. */
export type Post = { title: string; url: string; date: string; excerpt: string; image?: string; minutes?: number };

export const writing = {
  id: "writing",
  heading: "Read my thoughts",
  intro: "I write on Medium. These are my latest posts, pulled straight from there.",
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
  heading: "Where I’m aiming to sit",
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
    "The gap between “I can build it” and “I can explain it to the person signing the cheque” is where I want to work.",
  lens: { concept: "Perceptual map and competitive positioning.", rest: "" } satisfies LensTag,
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
      text: "The UAE’s push on AI, hospitality and tourism fits what I’ve built. Voice AI for hotels is a short walk from my last job.",
    },
    {
      label: "Threats",
      text: "AI tools make building cheaper for everyone. So my edge has to be deciding what to build and why, not just building it.",
    },
  ] satisfies Field[],
  lens: { concept: "SWOT", rest: ", applied to myself." } satisfies LensTag,
};

export const story = {
  id: "story",
  heading: "Story",
  /** Pull quote, lifted from the first paragraph. */
  pull: "deciding how a product works for the person using it.",
  paragraphs: [
    "I was an engineering student when a hackathon design task showed me what I actually liked: deciding how a product works for the person using it. I spent about a year and a half teaching myself design, then started working with startups from my 7th semester. I shipped apps at Wooloka (Testwin and UMLA), then designed a whole platform at Uniflik.",
    "At QuibbleAI I joined as a designer and kept picking up more: partner integrations, demos, the backlog, the plan to let clients configure their own agents. By then I was doing product work and wanted the business skills to do it properly. That’s why I’m at IMT.",
  ],
  lens: { concept: "Brand story and origin narrative.", rest: "" } satisfies LensTag,
};

export const closing = {
  id: "contact",
  headline: "Got a messy idea? Send it over.",
  line: "Summer 2027, UAE, product, platform or digital roles. If your team has something unclear that should become something clickable, I’d like 20 minutes.",
  buttons: { email: "Email me", linkedin: "LinkedIn", medium: "Medium", cv: "Download my CV" },
  lens: { concept: "Call to action and conversion.", rest: "" } satisfies LensTag,
};

export const report = {
  title: "Marketing lens report",
  intro:
    "The lens tags cover: positioning, value proposition, segmentation and targeting, features versus benefits, reasons to believe, case-based storytelling, perceptual map, SWOT, brand story, and call to action.",
  journeyLabel: "Visitor journey",
  /* The doc's "sections 2 to 4" (segments, value, proof) are named here, since the page order differs from the doc. */
  journey: [
    { stage: "attention", where: "in the hero", id: hero.id },
    { stage: "interest", where: "in the proof, value and segment sections", id: proof.id },
    { stage: "desire", where: "in the case files", id: cases.id },
    { stage: "action", where: "in the closing section", id: closing.id },
  ],
  columns: ["Concept", "Section", "Lens tag"] as const,
  back: "Back to the page",
  /* Section numbers match the numbers shown on the page. */
  rows: [
    { concept: "Positioning", id: hero.id, section: "Hero", lens: hero.lens },
    { concept: "Value proposition", id: hero.id, section: "Hero", lens: hero.lens },
    { concept: "Segmentation and targeting", id: segments.id, section: `07 ${segments.heading}`, lens: segments.lens },
    { concept: "Features versus benefits", id: value.id, section: `06 ${value.heading}`, lens: value.lens },
    { concept: "Reasons to believe", id: proof.id, section: `01 ${proof.heading}`, lens: proof.lens },
    { concept: "Case storytelling", id: cases.id, section: `02 ${cases.heading}`, lens: cases.lens },
    { concept: "Perceptual map", id: map.id, section: `08 ${map.heading}`, lens: map.lens },
    { concept: "SWOT", id: scan.id, section: `09 ${scan.heading}`, lens: scan.lens },
    { concept: "Brand story", id: story.id, section: `10 ${story.heading}`, lens: story.lens },
    { concept: "Call to action", id: closing.id, section: "11 Closing", lens: closing.lens },
  ],
};

export const notFound = {
  heading: "Nothing to click here yet.",
  back: "Back to the page",
};
