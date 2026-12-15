import { cases } from "@/content/content";
import { SectionHead } from "@/components/ui/SectionHead";
import { CasePanel } from "./CasePanel";
import { QuibbleCase } from "./QuibbleCase";
import { Beats } from "./Beats";
import { CaseFilesMotion } from "./CaseFilesMotion";
import { BrowserFrame } from "./visuals/BrowserFrame";
import { DayStrip } from "./visuals/DayStrip";

export function CaseFiles() {
  const { sitesforux, uniflik } = cases;
  return (
    <section id={cases.id} aria-labelledby="cases-title" className="pt-[var(--section)]">
      <div className="wrap">
        <SectionHead num="02" lens={cases.lens} />
        <h2
          id="cases-title"
          className="mt-6 font-display text-[clamp(4.5rem,17vw,15.5rem)] leading-[0.8] font-extrabold tracking-[-0.045em]"
        >
          {cases.heading}
        </h2>
      </div>

      <div className="mt-14 md:mt-20">
        <QuibbleCase index="01" />
        <CasePanel index="02" meta={sitesforux} visual={<BrowserFrame />}>
          <Beats fields={[sitesforux.insight, ...sitesforux.decisions]} />
        </CasePanel>
        <CasePanel index="03" meta={uniflik} visual={<DayStrip />}>
          <p className="max-w-[34em]">{uniflik.body}</p>
        </CasePanel>
      </div>
      <CaseFilesMotion />
    </section>
  );
}
