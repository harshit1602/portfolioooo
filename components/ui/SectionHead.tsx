import type { LensTag as LensTagData } from "@/content/content";
import { LensTag } from "./LensTag";

type Props = { num: string; label?: string; lens?: LensTagData; id?: string };

/** Mono section number and label, with the lens tag beside them when the lens is on. */
export function SectionHead({ num, label, lens, id }: Props) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-start md:gap-10">
      <p className="label flex gap-4 whitespace-nowrap">
        <span className="text-signal">{num}</span>
        {label && (
          <span id={id} className="text-mute">
            {label}
          </span>
        )}
      </p>
      {lens && <LensTag tag={lens} className="max-w-[34rem]" />}
    </div>
  );
}

type TitleProps = { num: string; lens?: LensTagData; id: string; children: React.ReactNode };

/** Section number and lens tag, then the doc's heading set large. */
export function SectionTitle({ num, lens, id, children }: TitleProps) {
  return (
    <>
      <SectionHead num={num} lens={lens} />
      <h2 id={id} className="mt-6 max-w-[14em] font-display text-section font-extrabold">
        {children}
      </h2>
    </>
  );
}
