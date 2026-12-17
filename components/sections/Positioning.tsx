import { file, map } from "@/content/content";
import { Frame } from "@/components/file/Frame";
import { Note, type NoteColor } from "@/components/file/Note";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { CursorTag } from "@/components/file/CursorTag";
import { PositioningMotion } from "./PositioningMotion";
import { DOT_PATH } from "./mapPath";

type RegionProps = { name: string; note: string; color: NoteColor; turn: number; className: string };

function Region({ name, note, color, turn, className }: RegionProps) {
  return (
    <div className={`absolute ${className}`}>
      <Note color={color} turn={turn} className="note-small">
        <p className="font-display text-[clamp(1rem,1.5vw,1.375rem)] leading-tight font-bold">{name}</p>
        {note && <p className="mt-1 text-[0.75rem] leading-snug md:text-[0.875rem]">{note}</p>}
      </Note>
    </div>
  );
}

/** A 2x2 map with a note for each kind of person. My cursor drags a dot from the bottom left into the top right as the map scrolls in. */
export function Positioning() {
  const { regions } = map;
  const [x, y] = DOT_PATH.to;
  const curve = `M${DOT_PATH.from.join(" ")} Q${DOT_PATH.via.join(" ")} ${DOT_PATH.to.join(" ")}`;

  return (
    <Frame id={map.id} titleId="map-title" note={map.note} tone="board" place="right" className="wrap py-[var(--section)]">
      <div className="grid-12 gap-y-12">
        <div className="col-span-12 lg:col-span-5">
          <SectionTitle id="map-title">
            {map.heading}
          </SectionTitle>
          <p className="mt-8 max-w-[26em] text-[clamp(1.125rem,1.5vw,1.3rem)] leading-[1.5]">{map.caption}</p>
        </div>

        <figure className="col-span-12 lg:col-span-7">
          <div className="flex gap-3 md:gap-4">
            <p className="label flex rotate-180 justify-between pt-7 text-mute [writing-mode:vertical-rl]">
              <span>{map.low}</span>
              <span className="text-fg">{map.axisY}</span>
              <span>{map.high}</span>
            </p>
            <div className="flex-1">
              <div id="map-plot" className="relative aspect-square">
                <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
                  <rect x="0" y="0" width="100" height="100" fill="none" stroke="var(--line)" vectorEffect="non-scaling-stroke" />
                  <line x1="50" y1="0" x2="50" y2="100" stroke="var(--line)" vectorEffect="non-scaling-stroke" />
                  <line x1="0" y1="50" x2="100" y2="50" stroke="var(--line)" vectorEffect="non-scaling-stroke" />
                  <polyline points="0,0 0,100 100,100" fill="none" stroke="var(--fg)" vectorEffect="non-scaling-stroke" />
                  <path d={curve} fill="none" stroke="var(--fg)" strokeDasharray="2 6" opacity="0.6" vectorEffect="non-scaling-stroke" />
                  <circle id="map-dot" r="2.4" fill="var(--signal)" stroke="var(--ink)" strokeWidth="0.35" transform={`translate(${x} ${y})`} />
                </svg>
                {/* PositioningMotion moves it along with the dot, as if I were dragging it */}
                <span id="map-cursor" className="owner-cursor" data-seen="" style={{ left: `${x}%`, top: `${y}%` }} aria-hidden="true">
                  <CursorTag name={file.owner} />
                </span>
                <Region {...regions.topLeft} color="butter" turn={-2} className="top-[4%] left-[4%] w-[36%]" />
                <Region {...regions.bottomRight} color="peach" turn={1.5} className="right-[4%] bottom-[4%] w-[36%]" />
                <Region {...regions.middle} color="white" turn={1} className="top-[51%] left-[36%] md:top-[47.5%]" />
                <Region {...regions.topRight} color="lime" turn={-1} className="right-[4%] bottom-[51%] w-[47%] md:bottom-[54%] md:w-[38%]" />
              </div>
              <p className="label mt-3 flex justify-between text-mute">
                <span>{map.low}</span>
                <span className="text-fg">{map.axisX}</span>
                <span>{map.high}</span>
              </p>
            </div>
          </div>
          <figcaption className="sr-only">
            {map.axisX} across, {map.axisY} up. {regions.topLeft.name}: {regions.topLeft.note}.{" "}
            {regions.bottomRight.name}: {regions.bottomRight.note}. {regions.middle.name} in the middle.{" "}
            {regions.topRight.name}, top right: {regions.topRight.note}
          </figcaption>
        </figure>
      </div>
      <PositioningMotion />
    </Frame>
  );
}
