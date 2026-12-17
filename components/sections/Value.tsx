import { value } from "@/content/content";
import { Frame } from "@/components/file/Frame";
import { Note, type NoteColor } from "@/components/file/Note";
import { SectionTitle } from "@/components/ui/SectionTitle";

const COLORS: NoteColor[] = ["butter", "white", "peach", "butter"];

/** Features versus benefits as a small flow: a note with what I do, an arrow, then what it means for you. Each pair moves as one. */
export function Value() {
  const { labels, rows } = value;
  return (
    <Frame id={value.id} titleId="value-title" note={value.note} tone="board" className="wrap py-[var(--section)]">
      <SectionTitle id="value-title">{value.heading}</SectionTitle>

      <ol className="mt-12 grid gap-x-10 gap-y-12 md:mt-16 min-[1440px]:grid-cols-2">
        {rows.map(({ does, means }, i) => (
          <li key={does} className="flow" data-drag="" data-cursor="drag">
            <Note color={COLORS[i % COLORS.length]!} turn={i % 2 ? 1 : -1} fixed>
              <p className="label">{labels.does}</p>
              <p className="mt-3 leading-[1.35]">{does}</p>
            </Note>
            <svg viewBox="0 0 56 16" className="flow-arrow" aria-hidden="true">
              <path d="M0 8h53M46 1.5 53 8l-7 6.5" />
            </svg>
            <div className="flow-end" data-last={i === rows.length - 1 || undefined}>
              <p className="label">{labels.means}</p>
              <p className="mt-3 font-display text-[clamp(1.375rem,1.65vw,1.75rem)] leading-[1.08] font-bold tracking-[-0.02em]">{means}</p>
            </div>
          </li>
        ))}
      </ol>
    </Frame>
  );
}
