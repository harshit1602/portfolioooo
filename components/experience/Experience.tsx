import { experience } from "@/content/content";
import { ExperienceMotion } from "./ExperienceMotion";

/**
 * Paper section. The statement stays pinned on the left while the timeline scrolls past it;
 * the line draws down and each stop lights up as it reaches the reading line.
 */
export function Experience() {
  return (
    <section id={experience.id} aria-labelledby="experience-title" className="on-paper dots py-[var(--section)]">
      <div className="wrap grid-12 gap-y-14">
        <div className="col-span-12 lg:col-span-5">
          <div className="lg:sticky lg:top-[calc(var(--nav-h)+56px)]">
            <div className="label flex gap-4">
              <span className="bg-signal px-1 text-ink">03</span>
              <h2 id="experience-title" className="label text-mute">
                {experience.heading}
              </h2>
            </div>
            <p className="mt-8 max-w-[12em] font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] font-bold tracking-[-0.03em]">
              {experience.statement}
            </p>
          </div>
        </div>

        <div id="timeline" className="timeline col-span-12 lg:col-span-6 lg:col-start-7">
          <span className="tl-track" aria-hidden="true">
            <span className="tl-fill" />
          </span>
          <ol>
            {experience.nodes.map((n) => (
              <li key={n.title} className="tl-node">
                <span className="tl-dot" aria-hidden="true" />
                <p className="label text-mute">
                  {n.when}
                  {n.note && <span className="ml-4 text-fg">{n.note}</span>}
                </p>
                <h3 className="tl-title mt-2 font-display text-[clamp(1.75rem,2.8vw,2.5rem)] leading-[1.02] font-bold tracking-[-0.02em]">
                  {n.title}
                </h3>
                <p className="tl-lines mt-4 max-w-[34em] text-[1.0625rem] leading-[1.55]">{n.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <ExperienceMotion />
    </section>
  );
}
