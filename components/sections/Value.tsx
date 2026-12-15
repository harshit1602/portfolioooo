import { value } from "@/content/content";
import { SectionTitle } from "@/components/ui/SectionHead";

/* An offset bento on large screens: wide then narrow, narrow then wide. The last tile is signal green. */
const LAYOUT = ["md:col-span-12 lg:col-span-7", "md:col-span-6 lg:col-span-5", "md:col-span-6 lg:col-span-5", "md:col-span-12 lg:col-span-7"];

/** Features versus benefits as a bento grid: what I do in small type, what it means for you large. */
export function Value() {
  const { labels, rows } = value;
  return (
    <section id={value.id} aria-labelledby="value-title" className="wrap py-[var(--section)]">
      <SectionTitle num="06" lens={value.lens} id="value-title">
        {value.heading}
      </SectionTitle>

      <ol className="mt-14 grid grid-cols-1 gap-4 md:mt-20 md:grid-cols-12">
        {rows.map(({ does, means }, i) => {
          const wide = i === 0 || i === 3;
          const signal = i === rows.length - 1;
          return (
            <li key={does} className={`bento ${signal ? "bento-signal" : ""} ${LAYOUT[i] ?? "md:col-span-6"}`}>
              <p className={`label flex gap-3 ${signal ? "text-ink/70" : "text-mute"}`}>
                <span className={signal ? "text-ink" : "text-fg"}>{String(i + 1).padStart(2, "0")}</span>
                {labels.does}
              </p>
              <p className="mt-3 max-w-[26em] text-lg leading-[1.4]">{does}</p>

              <div className="mt-auto pt-12">
                <p className={`label ${signal ? "text-ink/70" : "text-mute"}`}>{labels.means}</p>
                <p
                  className={`mt-3 max-w-[18em] font-display leading-[1.02] font-bold tracking-[-0.025em] ${
                    wide ? "text-[clamp(1.75rem,3.4vw,3rem)]" : "text-[clamp(1.5rem,2.2vw,2rem)]"
                  } ${signal ? "" : "text-signal"}`}
                >
                  {means}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
