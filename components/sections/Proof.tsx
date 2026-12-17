import { proof } from "@/content/content";
import { Frame } from "@/components/file/Frame";
import { ProofMotion } from "./ProofMotion";

/**
 * Five numbers. On large screens the section holds still while they travel sideways across it, each one
 * nearly as tall as the frame, and the last panel hands over to the case files. On small screens, and
 * with reduced motion, they are plain rows divided by hairlines.
 */
export function Proof() {
  return (
    <Frame id={proof.id} titleId="proof-title" note={proof.note} pinned className="proof">
      <div className="wrap">
        <h2 id="proof-title" className="label font-normal! text-mute">
          {proof.heading}
        </h2>
      </div>

      <div className="proof-view">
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
    </Frame>
  );
}
