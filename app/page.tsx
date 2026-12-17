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
import { LayersPanel } from "@/components/file/LayersPanel";
import { NoteDrag } from "@/components/file/NoteDrag";
import { SelectionBox } from "@/components/file/SelectionBox";
import { JsonLd } from "@/components/ui/JsonLd";
import { LitDots } from "@/components/ui/LitDots";
import { homeJsonLd } from "@/lib/jsonLd";

/* The page reads as a story: the results, the messes behind them, how I got here, then the visitor's
   own mess, and the longer Story before the close. Outside work and Writing sit right after
   Experience, so the photos and posts are seen early. It is laid out like a design file: below the hero,
   every section is a frame on the canvas with the layers panel beside it. Finished work sits in solid frames
   and the thinking on boards with sticky notes. Keep `frames` in content.ts in
   this same order: it numbers them. */
export default function Home() {
  return (
    <>
      <JsonLd data={homeJsonLd} />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteNav />
      <main id="main" className="relative isolate">
        <Hero />
        <div className="file">
          <LitDots />
          <LayersPanel />
          <div className="file-canvas">
            <NoteDrag />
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
          </div>
        </div>
        <SelectionBox />
      </main>
      <SiteFooter />
      <IdeaPanel />
    </>
  );
}
