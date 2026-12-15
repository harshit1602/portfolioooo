import { map } from "@/content/content";
import { SectionTitle } from "@/components/ui/SectionHead";
import { PositioningMotion } from "./PositioningMotion";
import { DOT_PATH } from "./mapPath";

function Region({ name, note, className, me = false }: { name: string; note: string; className: string; me?: boolean }) {
  return (
    <div className={`absolute max-w-[44%] ${className}`}>
      <p className={`font-display text-[clamp(1.125rem,1.8vw,1.5rem)] leading-tight font-bold ${me ? "text-signal" : ""}`}>
        {name}
      </p>
      {note && <p className="mt-1 text-[0.8125rem] leading-snug text-mute md:text-[0.9375rem]">{note}</p>}
    </div>
  );
}

/** A 2x2 map. A signal dot travels from the bottom left into the top right as the map scrolls in. */
export function Positioning() {
  const { regions } = map;
  const [x, y] = DOT_PATH.to;
  const curve = `M${DOT_PATH.from.join(" ")} Q${DOT_PATH.via.join(" ")} ${DOT_PATH.to.join(" ")}`;

  return (
    <section id={map.id} aria-labelledby="map-title" className="wrap py-[var(--section)]">
      <div className="grid-12 gap-y-12">
        <div className="col-span-12 lg:col-span-5">
          <SectionTitle num="08" lens={map.lens} id="map-title">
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
                  <path d={curve} fill="none" stroke="var(--signal)" strokeDasharray="2 6" opacity="0.5" vectorEffect="non-scaling-stroke" />
                  <circle id="map-dot" r="2.4" fill="var(--signal)" transform={`translate(${x} ${y})`} />
                </svg>
                <Region {...regions.topLeft} className="top-[4%] left-[4%]" />
                <Region {...regions.bottomRight} className="right-[4%] bottom-[4%] text-right" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-bg px-3 py-1">
                  <p className="font-display text-[clamp(1.125rem,1.8vw,1.5rem)] font-bold">{regions.middle.name}</p>
                </div>
                <Region {...regions.topRight} me className="right-[4%] bottom-[calc(50%+16px)] text-right" />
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
    </section>
  );
}
