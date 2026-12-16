import { cases, segments } from "@/content/content";
import { SectionTitle } from "@/components/ui/SectionHead";

/** Three segments as large rows, each with its audience in the margin. */
export function Segments() {
  return (
    <section id={segments.id} aria-labelledby="segments-title" className="wrap py-[var(--section)]">
      <SectionTitle num="06" note={segments.note} id="segments-title">
        {segments.heading}
      </SectionTitle>

      <ul className="mt-14 border-b border-line md:mt-20">
        {segments.items.map((item) => (
          <li key={item.label} className="segment grid-12 gap-y-4 border-t border-line py-10 md:py-14">
            <p className="label col-span-12 flex items-center gap-3 self-start md:col-span-3 md:pt-4">
              <span className="segment-mark" aria-hidden="true" />
              {item.label}
            </p>
            <div className="col-span-12 md:col-span-9 lg:col-span-8">
              <p className="font-display text-[clamp(1.75rem,3.4vw,2.875rem)] leading-[1.06] font-bold tracking-[-0.02em]">
                {item.lead}
              </p>
              <p className="mt-5 max-w-[38em] text-mute">
                {item.body}
                {item.link && (
                  <>
                    {" "}
                    <a href={`#${cases.id}`} className="link font-medium text-fg">
                      {item.link}
                    </a>
                  </>
                )}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
