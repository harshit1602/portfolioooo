import { scan } from "@/content/content";
import { SectionTitle } from "@/components/ui/SectionHead";

/* Hairlines only on the inner edges, so the four read as quadrants divided by a cross. */
const edges = ["md:border-r md:border-b", "md:border-b", "md:border-r", ""];

/** SWOT as four typographic quadrants. Hovering one dims the others and fills its letter. */
export function Scan() {
  return (
    <section id={scan.id} aria-labelledby="scan-title" className="wrap py-[var(--section)]">
      <SectionTitle num="09" lens={scan.lens} id="scan-title">
        {scan.heading}
      </SectionTitle>

      <dl className="quads mt-14 grid md:mt-20 md:grid-cols-2">
        {scan.items.map((item, i) => (
          <div
            key={item.label}
            className={`quad relative border-t border-line py-10 first:border-t-0 md:border-t-0 md:p-10 lg:p-14 ${edges[i]} ${
              i % 2 === 0 ? "md:pl-0 lg:pl-0" : "md:pr-0 lg:pr-0"
            }`}
          >
            <span className="scan-letter text-outline" aria-hidden="true">
              {item.label.charAt(0)}
            </span>
            <dt className="relative font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-none font-bold tracking-[-0.02em]">
              {item.label}
            </dt>
            <dd className="relative mt-5 max-w-[28em] md:mr-[clamp(6rem,11vw,10rem)]">{item.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
