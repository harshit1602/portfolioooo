import { proof } from "@/content/content";
import { SectionHead } from "@/components/ui/SectionHead";
import { ProofMotion } from "./ProofMotion";

/** Five numbers as rows divided by hairlines; odd rows swap sides so the strip zigzags. */
export function Proof() {
  return (
    <section id={proof.id} aria-labelledby="proof-title" className="wrap py-[var(--section)]">
      <SectionHead num="01" label={proof.heading} lens={proof.lens} id="proof-title" />

      <ol className="mt-12 border-b border-line md:mt-16">
        {proof.items.map((item, i) => {
          const flip = i % 2 === 1;
          return (
            <li
              key={item.caption}
              className="proof-row grid-12 items-end gap-y-3 border-t border-line py-6 md:py-8"
            >
              <p
                className={`col-span-12 font-display leading-[0.85] font-extrabold tracking-[-0.04em] text-signal md:col-span-8 ${
                  flip ? "md:order-2 md:col-start-5 md:text-right" : ""
                }`}
              >
                {item.before && <span className="proof-unit mr-[0.25em]">{item.before}</span>}
                <span className="proof-figure" data-count={item.figure}>
                  {item.figure}
                </span>
                {item.after && <span className="proof-unit ml-[0.2em]">{item.after}</span>}
              </p>
              <p
                className={`label col-span-12 max-w-[30ch] text-mute md:col-span-4 md:pb-3 ${
                  flip
                    ? "md:order-1 md:col-start-1 md:row-start-1"
                    : "md:col-start-9 md:justify-self-end md:text-right"
                }`}
              >
                {item.caption}
              </p>
            </li>
          );
        })}
      </ol>
      <ProofMotion />
    </section>
  );
}
