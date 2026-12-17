import { cases } from "@/content/content";
import { CaseIndex, CaseShell, caseOutcome, caseTitle } from "./CasePanel";
import { BrowserFrame } from "./visuals/BrowserFrame";

const { sitesforux } = cases;

/** SitesforUX: the story in one row on top, the live site across the full width below it. */
export function SitesCase({ index }: { index: string }) {
  const titleId = `case-${index}`;
  return (
    <CaseShell title={sitesforux.title} titleId={titleId} fill>
      <div className="grid-12 gap-y-6 lg:items-end">
        <div className="col-span-12 lg:col-span-4">
          <h3 id={titleId} className={caseTitle}>
            {sitesforux.title}
          </h3>
          <p className={`mt-4 ${caseOutcome}`}>{sitesforux.outcome}</p>
        </div>
        <p className="col-span-12 max-w-[34em] leading-[1.5] text-fg/80 lg:col-span-4">{sitesforux.body}</p>
        <CaseIndex
          index={index}
          role={sitesforux.role}
          tools={sitesforux.tools}
          className="order-first col-span-12 lg:order-none lg:col-span-4"
        />
      </div>
      <BrowserFrame className="mt-8 lg:mt-7 lg:flex-1" />
    </CaseShell>
  );
}
