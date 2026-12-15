import type { Metadata, Viewport } from "next";
import { display, mono, sans, serif } from "@/lib/fonts";
import { links, site } from "@/content/content";
import { MotionRoot } from "@/components/motion/MotionRoot";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: `${site.name} (${site.handle})`,
    title: site.title,
    description: site.description,
    locale: "en",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0c0c0d",
};

/* Runs before paint so the lens state and JS only styles never flash. ?lens=1 lets a reader share a link with the lens on.
   It also holds the hero intro (hero-wait) until the display and serif fonts have loaded, at most 1.5s,
   so the letters and the big name never show in a fallback font and then jump when the real one arrives.
   With motion allowed it also sets hero-build, which keeps the hero's parts hidden for the cursor build
   (components/hero/HeroBuild.tsx); if that never runs, they show after 8s anyway. */
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');try{var q=new URLSearchParams(location.search).get('lens');var s=q!==null?(q==='0'?'off':'on'):localStorage.getItem('lens');if(s==='on')d.setAttribute('data-lens','on')}catch(e){}
try{if(!document.fonts||matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.classList.add('hero-wait','hero-build');window.__heroBuild=setTimeout(function(){d.classList.remove('hero-build')},8000);var go=function(){d.classList.remove('hero-wait')};setTimeout(go,1500);var load=function(){var cs=getComputedStyle(d),f=cs.getPropertyValue('--nf-display'),s=cs.getPropertyValue('--nf-serif');if(!f)return go();Promise.all([document.fonts.load('700 64px '+f),s?document.fonts.load('400 64px '+s):0]).then(go,go)};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',load);else load()}catch(e){d.classList.remove('hero-wait','hero-build')}})()`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  /* The handle, so a search for iuxerharshit finds this site as Harshit Goyal's */
  alternateName: site.handle,
  url: site.url,
  description: site.description,
  affiliation: { "@type": "CollegeOrUniversity", name: "IMT Ghaziabad" },
  sameAs: [links.linkedin, links.medium, links.sitesforux].filter(Boolean),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${serif.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body>
        <div className="progress" aria-hidden="true" />
        {children}
        <MotionRoot />
      </body>
    </html>
  );
}
