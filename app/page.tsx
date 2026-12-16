import { PageCanvas } from "@/components/canvas/PageCanvas";
import { SiteNav } from "@/components/nav/SiteNav";
import { SiteFooter } from "@/components/nav/SiteFooter";
import { IdeaPanel } from "@/components/idea/IdeaPanel";
import { Hero } from "@/components/hero/Hero";
import { Proof } from "@/components/sections/Proof";
import { CaseFiles } from "@/components/cases/CaseFiles";
import { Experience } from "@/components/experience/Experience";
import { Outside } from "@/components/sections/Outside";
import { Writing } from "@/components/sections/Writing";
import { Value } from "@/components/sections/Value";
import { Segments } from "@/components/sections/Segments";
import { Positioning } from "@/components/sections/Positioning";
import { Scan } from "@/components/sections/Scan";
import { Story } from "@/components/sections/Story";
import { Closing } from "@/components/sections/Closing";

/* The page reads as a story: the results, the messes behind them, how I got here, then the visitor's
   own mess, and the longer Story before the close. Section numbers on the page follow this order, starting after the hero. Outside work and Writing
   sit right after Experience, so the photos and posts are seen early. */
export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteNav />
      <main id="main" className="relative isolate">
        <PageCanvas />
        <Hero />
        <Proof />
        <CaseFiles />
        <Experience />
        <Outside />
        <Writing />
        <Segments />
        <Value />
        <Positioning />
        <Scan />
        <Story />
        <Closing />
      </main>
      <SiteFooter />
      <IdeaPanel />
    </>
  );
}
