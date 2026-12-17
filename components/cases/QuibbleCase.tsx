import type { ReactNode } from "react";
import { cases, type CaseMeta } from "@/content/content";
import { CaseIndex, CaseShell, caseOutcome, caseTitle } from "./CasePanel";
import { BookingCall } from "./visuals/BookingCall";
import { PlatformTour } from "./visuals/PlatformTour";

const { quibble } = cases;

type HalfProps = { id: string; meta: CaseMeta; visual: ReactNode; className?: string };

/**
 * One half of the split: role and title, the result, a sentence or two, then the illustration.
 * On large screens both halves are the same height and the illustration takes whatever room is left.
 */
function Half({ id, meta, visual, className = "" }: HalfProps) {
  return (
    <section aria-labelledby={id} className={`flex flex-col gap-8 py-10 lg:gap-6 lg:pt-7 lg:pb-0 ${className}`}>
      <div>
        <p className="label text-mute">{meta.role}</p>
        <h4 id={id} className="mt-3 font-display text-[clamp(1.5rem,1.9vw,2rem)] leading-[1.02] font-bold tracking-[-0.025em]">
          {meta.title}
        </h4>
        <p className={`mt-4 ${caseOutcome}`}>{meta.outcome}</p>
        <p className="mt-3 max-w-[38em] leading-[1.5] text-fg/80">{meta.body}</p>
      </div>
      <div className="flex flex-1 flex-col [&>*]:flex-1">{visual}</div>
    </section>
  );
}

/** QuibbleAI as one case file, split into the integration week and the new platform. */
export function QuibbleCase({ index }: { index: string }) {
  const titleId = `case-${index}`;
  return (
    <CaseShell title={quibble.title} titleId={titleId}>
      <div className="grid-12 gap-y-8">
        <h3 id={titleId} className={`col-span-12 lg:col-span-7 lg:self-end ${caseTitle}`}>
          {quibble.title}
        </h3>
        <CaseIndex index={index} role={quibble.role} className="order-first col-span-12 lg:order-none lg:col-span-4 lg:col-start-9" />
      </div>

      <div className="mt-8 border-t border-line lg:mt-6 lg:grid lg:grid-cols-2 lg:gap-x-12">
        <Half id={`${titleId}-a`} meta={quibble.hotel} visual={<BookingCall />} />
        <Half
          id={`${titleId}-b`}
          meta={quibble.platform}
          visual={<PlatformTour />}
          className="border-t border-line lg:border-t-0 lg:border-l lg:pl-12"
        />
      </div>
    </CaseShell>
  );
}
