import { scan } from "@/content/content";
import { Frame } from "@/components/file/Frame";
import { Note, type NoteColor } from "@/components/file/Note";
import { SectionTitle } from "@/components/ui/SectionTitle";

const LOOK: { color: NoteColor; turn: number }[] = [
  { color: "lime", turn: -1 },
  { color: "peach", turn: 0.8 },
  { color: "butter", turn: 0.7 },
  { color: "white", turn: -1.1 },
];

/** SWOT as four sticky notes, each with its letter. */
export function Scan() {
  return (
    <Frame id={scan.id} titleId="scan-title" note={scan.note} tone="board" place="left" className="wrap py-[var(--section)]">
      <SectionTitle id="scan-title">{scan.heading}</SectionTitle>

      <ul className="mt-12 grid gap-6 md:mt-16 md:grid-cols-2">
        {scan.items.map((item, i) => (
          <li key={item.label} className="grid">
            <Note {...LOOK[i % LOOK.length]!} signed>
              <span className="scan-letter" aria-hidden="true">
                {item.label.charAt(0)}
              </span>
              <h3 className="font-display text-[clamp(1.75rem,2.6vw,2.25rem)] leading-none tracking-[-0.02em]">{item.label}</h3>
              <p className="mt-5 max-w-[26em] pr-[clamp(3rem,8vw,7rem)] leading-[1.5]">{item.text}</p>
            </Note>
          </li>
        ))}
      </ul>
    </Frame>
  );
}
