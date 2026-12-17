import type { Metadata, Viewport } from "next";
import { display, mono, sans, serif } from "@/lib/fonts";
import { site } from "@/content/content";
import { MotionRoot } from "@/components/motion/MotionRoot";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  alternates: { canonical: "/" },
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  openGraph: {
    type: "website",
    url: "/",
    siteName: `${site.name} (${site.handle})`,
    title: site.title,
    description: site.description,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  verification: site.googleVerification ? { google: site.googleVerification } : undefined,
};

export const viewport: Viewport = {
  themeColor: "#0c0c0d",
};

/* Runs before paint so JS only styles never flash. It also holds the hero intro (hero-wait) until the display and serif fonts have loaded, at most 1.5s,
   so the letters and the big name never show in a fallback font and then jump when the real one arrives.
   With motion allowed it also sets hero-build, which keeps the hero's parts hidden for the cursor build
   (components/hero/HeroBuild.tsx); if that never runs, they show after 8s anyway. */
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');
try{if(!document.fonts||matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.classList.add('hero-wait','hero-build');window.__heroBuild=setTimeout(function(){d.classList.remove('hero-build')},8000);var go=function(){d.classList.remove('hero-wait')};setTimeout(go,1500);var load=function(){var cs=getComputedStyle(d),f=cs.getPropertyValue('--nf-display'),s=cs.getPropertyValue('--nf-serif');if(!f)return go();Promise.all([document.fonts.load('700 64px '+f),s?document.fonts.load('400 64px '+s):0]).then(go,go)};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',load);else load()}catch(e){d.classList.remove('hero-wait','hero-build')}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${serif.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <div className="progress" aria-hidden="true" />
        {children}
        <MotionRoot />
      </body>
    </html>
  );
}
