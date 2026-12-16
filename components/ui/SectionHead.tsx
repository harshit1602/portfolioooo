import type { ClassNote } from "@/content/content";
import { ClassPin } from "./ClassPin";

type Props = { num: string; label?: string; note?: ClassNote; id?: string };

/** Mono section number and label, with the section's marketing class pin at the other end of the row. */
export function SectionHead({ num, label, note, id }: Props) {
  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-10">
      <p className="label flex gap-4 whitespace-nowrap">
        <span className="text-signal">{num}</span>
        {label && (
          <span id={id} className="text-mute">
            {label}
          </span>
        )}
      </p>
      {note && <ClassPin note={note} />}
    </div>
  );
}

type TitleProps = { num: string; note?: ClassNote; id: string; children: React.ReactNode };

/** Section number and class pin, then the heading set large. */
export function SectionTitle({ num, note, id, children }: TitleProps) {
  return (
    <>
      <SectionHead num={num} note={note} />
      <h2 id={id} className="mt-6 max-w-[14em] font-display text-section font-extrabold">
        {children}
      </h2>
    </>
  );
}
