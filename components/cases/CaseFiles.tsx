import { cases } from "@/content/content";
import { Frame } from "@/components/file/Frame";
import { OwnerCursor } from "@/components/file/OwnerCursor";
import { CasePanel } from "./CasePanel";
import { QuibbleCase } from "./QuibbleCase";
import { SitesCase } from "./SitesCase";
import { CaseFilesMotion } from "./CaseFilesMotion";
import { FigmaScene } from "./visuals/FigmaScene";

export function CaseFiles() {
  return (
    <Frame id={cases.id} titleId="cases-title" note={cases.note} tone="board" className="pt-[var(--section)]">
      <div className="wrap relative">
        <h2
          id="cases-title"
          className="font-display max-w-[8em] text-[clamp(3.5rem,7vw,7rem)] leading-[0.88] font-extrabold tracking-[-0.045em]"
        >
          {cases.heading}
        </h2>
        <OwnerCursor className="top-[calc(100%-4px)] left-[52%]" />
      </div>

      <div className="case-list mt-14 md:mt-20">
        <QuibbleCase index="01" />
        <SitesCase index="02" />
        <CasePanel index="03" meta={cases.uniflik} visual={<FigmaScene />} />
      </div>
      <CaseFilesMotion />
    </Frame>
  );
}
