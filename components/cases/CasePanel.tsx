import type { ReactNode } from "react";
import type { CaseMeta } from "@/content/content";
import { Rich } from "@/components/ui/Rich";

/**
 * The frame every case file shares. On large screens the panels are sticky, so each one slides over
 * the last; CaseFilesMotion scales and dims the one underneath.
 */
export function CaseShell({ titleId, children }: { titleId: string; children: ReactNode }) {
  return (
    <article className="case" aria-labelledby={titleId}>
      <div className="case-inner">
        <div className="wrap w-full py-12 md:py-16 lg:py-12">{children}</div>
        <div className="case-dim" aria-hidden="true" />
      </div>
    </article>
  );
}

/** The outlined case number with the role (and tools, when the doc names them) beside it. */
export function CaseIndex({ index, role, tools, className = "" }: { index: string; role: string; tools?: string; className?: string }) {
  return (
    <div className={`flex items-end justify-between gap-6 ${className}`}>
      <span className="case-index text-outline" aria-hidden="true">
        {index}
      </span>
      <dl className="label max-w-[24ch] space-y-3 pb-1 text-right">
        <div>
          <dt className="text-mute">Role</dt>
          <dd className="mt-1">{role}</dd>
        </div>
        {tools && (
          <div>
            <dt className="text-mute">Tools</dt>
            <dd className="mt-1">{tools}</dd>
          </div>
        )}
      </dl>
    </div>
  );
}

export const caseTitle = "case-title font-display text-[clamp(2.25rem,4.4vw,4rem)] leading-[0.95] font-bold tracking-[-0.03em]";
export const caseOutcome =
  "max-w-[30em] font-display text-[clamp(1.25rem,1.7vw,1.5rem)] leading-[1.2] font-semibold text-signal";

type Props = { index: string; meta: CaseMeta; visual: ReactNode; children: ReactNode };

/** A single case file: story on the left, number and illustration on the right. */
export function CasePanel({ index, meta, visual, children }: Props) {
  const titleId = `case-${index}`;
  return (
    <CaseShell titleId={titleId}>
      <div className="grid-12 gap-y-8">
        <div className="col-span-12 lg:col-span-6 lg:row-span-2 lg:row-start-1 lg:self-center">
          <h3 id={titleId} className={caseTitle}>
            {meta.title}
          </h3>
          <p className={`mt-5 ${caseOutcome}`}>
            <Rich text={meta.outcome} />
          </p>
          <div className="mt-8 lg:mt-10">{children}</div>
        </div>

        <CaseIndex
          index={index}
          role={meta.role}
          tools={meta.tools}
          className="order-first col-span-12 lg:order-none lg:col-span-5 lg:col-start-8 lg:row-start-1"
        />

        <div className="col-span-12 md:col-span-10 lg:col-span-5 lg:col-start-8 lg:row-start-2">{visual}</div>
      </div>
    </CaseShell>
  );
}
