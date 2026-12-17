import { cases, segments } from "@/content/content";
import { Frame } from "@/components/file/Frame";
import { Note, type NoteColor } from "@/components/file/Note";
import { SectionTitle } from "@/components/ui/SectionTitle";

const LOOK: { color: NoteColor; turn: number; className: string }[] = [
  { color: "butter", turn: -1.6, className: "" },
  { color: "peach", turn: 1.2, className: "lg:mt-12" },
  { color: "white", turn: -0.8, className: "lg:mt-4" },
];

/** Three kinds of visitor, a sticky note each. */
export function Segments() {
  return (
    <Frame id={segments.id} titleId="segments-title" note={segments.note} tone="board" className="wrap py-[var(--section)]">
      <SectionTitle id="segments-title">{segments.heading}</SectionTitle>

      <ul className="mt-12 grid items-start gap-6 md:mt-16 lg:grid-cols-3">
        {segments.items.map((item, i) => {
          const { className, ...look } = LOOK[i % LOOK.length]!;
          return (
            <li key={item.label} className={className}>
              <Note {...look} signed className="lg:min-h-[26rem]">
                <p className="label">{item.label}</p>
                <p className="mt-5 font-display text-[clamp(1.5rem,2vw,1.875rem)] leading-[1.08] font-bold tracking-[-0.02em]">
                  {item.lead}
                </p>
                <p className="mt-4 text-base leading-[1.5]">
                  {item.body}
                  {item.link && (
                    <>
                      {" "}
                      <a href={`#${cases.id}`} className="link font-semibold">
                        {item.link}
                      </a>
                    </>
                  )}
                </p>
              </Note>
            </li>
          );
        })}
      </ul>
    </Frame>
  );
}
