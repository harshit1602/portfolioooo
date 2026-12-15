import type { ReactNode } from "react";
import { cases, type Field } from "@/content/content";
import { Rich } from "@/components/ui/Rich";
import { Beats } from "./Beats";
import { CaseIndex, CaseShell, caseOutcome, caseTitle } from "./CasePanel";
import { BookingFlow } from "./visuals/BookingFlow";
import { AgentPlatform } from "./visuals/AgentPlatform";

const { quibble } = cases;

type HalfProps = { id: string; role: string; title: string; children: ReactNode; visual: ReactNode; className?: string };

/**
 * One half of the split: role and title, then the story, then the illustration.
 * On large screens both halves are the same height and the illustration takes whatever room is
 * left, so the shorter story never leaves a hole.
 */
function Half({ id, role, title, children, visual, className = "" }: HalfProps) {
  return (
    <section aria-labelledby={id} className={`flex flex-col gap-8 py-10 ${className}`}>
      <div>
        <p className="label text-mute">{role}</p>
        <h4 id={id} className="mt-3 font-display text-[clamp(1.6rem,2.4vw,2.25rem)] leading-[1.02] font-bold tracking-[-0.025em]">
          {title}
        </h4>
      </div>
      <div>{children}</div>
      <div className="flex flex-1 flex-col [&>*]:flex-1">{visual}</div>
    </section>
  );
}

/** How the platform was made, as three numbered steps. */
function Steps({ steps }: { steps: Field[] }) {
  return (
    <ol className="mt-8 grid gap-px overflow-hidden rounded-[12px] border border-line bg-line sm:grid-cols-3 lg:grid-cols-1">
      {steps.map((s, i) => (
        <li key={s.label} className="flex flex-col gap-3 bg-bg p-5">
          <span className="label flex items-center gap-2">
            <span className="text-signal">{String(i + 1).padStart(2, "0")}</span>
            <span className="text-mute">{s.label}</span>
          </span>
          <span className="text-[0.9375rem] leading-[1.5]">{s.text}</span>
        </li>
      ))}
    </ol>
  );
}

/** QuibbleAI as one case file, split into the integration week and the new platform. */
export function QuibbleCase({ index }: { index: string }) {
  const { hotel, platform } = quibble;
  const titleId = `case-${index}`;
  return (
    <CaseShell titleId={titleId}>
      <div className="grid-12 gap-y-8">
        <div className="col-span-12 lg:col-span-7 lg:self-end">
          <h3 id={titleId} className={caseTitle}>
            {quibble.title}
          </h3>
          <p className="mt-5 max-w-[36em] text-lg leading-[1.5]">{quibble.intro}</p>
        </div>
        <CaseIndex index={index} role={quibble.role} className="order-first col-span-12 lg:order-none lg:col-span-4 lg:col-start-9" />
      </div>

      <div className="mt-10 border-t border-line lg:grid lg:grid-cols-2 lg:gap-x-12">
        <Half id={`${titleId}-a`} role={hotel.role} title={hotel.title} visual={<BookingFlow />}>
          <p className={caseOutcome}>
            <Rich text={hotel.outcome} />
          </p>
          <Beats fields={hotel.fields} className="mt-8 sm:grid-cols-2" />
        </Half>
        <Half
          id={`${titleId}-b`}
          role={platform.role}
          title={platform.title}
          visual={<AgentPlatform />}
          className="border-t border-line lg:border-t-0 lg:border-l lg:pl-12"
        >
          <p className="max-w-[30em] font-display text-[clamp(1.25rem,1.7vw,1.5rem)] leading-[1.2] font-semibold">{platform.lead}</p>
          <Steps steps={platform.steps} />
        </Half>
      </div>
    </CaseShell>
  );
}
