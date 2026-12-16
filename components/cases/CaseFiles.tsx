import { cases } from "@/content/content";
import { SectionHead } from "@/components/ui/SectionHead";
import { CasePanel } from "./CasePanel";
import { QuibbleCase } from "./QuibbleCase";
import { SitesCase } from "./SitesCase";
import { CaseFilesMotion } from "./CaseFilesMotion";
import { FigmaScene } from "./visuals/FigmaScene";

export function CaseFiles() {
  return (
    <section id={cases.id} aria-labelledby="cases-title" className="pt-[var(--section)]">
      <div className="wrap">
        <SectionHead num="02" label={cases.label} note={cases.note} />
        <h2
          id="cases-title"
          className="mt-6 font-display max-w-[8em] text-[clamp(3.5rem,11.5vw,10.5rem)] leading-[0.88] font-extrabold tracking-[-0.045em]"
        >
          {cases.heading}
        </h2>
      </div>

      <div className="mt-14 md:mt-20">
        <QuibbleCase index="01" />
        <SitesCase index="02" />
        <CasePanel index="03" meta={cases.uniflik} visual={<FigmaScene />} />
      </div>
      <CaseFilesMotion />
    </section>
  );
}
