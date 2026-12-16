import { proof } from "@/content/content";
import { SectionHead } from "@/components/ui/SectionHead";
import { ProofMotion } from "./ProofMotion";

/**
 * Five numbers. On large screens the section holds still while they travel sideways across it, each one
 * nearly as tall as the screen, and the last panel hands over to the case files. On small screens, and
 * with reduced motion, they are plain rows divided by hairlines.
 */
export function Proof() {
  return (
    <section id={proof.id} aria-labelledby="proof-title" className="proof">
      <div className="proof-pin">
        <div className="wrap">
          <SectionHead num="01" label={proof.heading} note={proof.note} id="proof-title" />
        </div>

        <div className="proof-track">
          <ol className="proof-list">
            {proof.items.map((item) => (
              <li key={item.caption} className="proof-row">
                <p className="proof-line font-display font-extrabold text-signal">
                  {item.before && <span className="proof-unit mr-[0.25em]">{item.before}</span>}
                  <span className="proof-figure" data-count={item.figure}>
                    {item.figure}
                  </span>
                  {item.after && <span className="proof-unit ml-[0.2em]">{item.after}</span>}
                </p>
                <p className="proof-caption">{item.caption}</p>
              </li>
            ))}
          </ol>
          <p className="proof-next font-display font-bold">{proof.next}</p>
        </div>
      </div>
      <ProofMotion />
    </section>
  );
}
