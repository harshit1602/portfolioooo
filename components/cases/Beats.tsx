import type { Field } from "@/content/content";
import { Rich } from "@/components/ui/Rich";

/** The labelled beats of a case (Brief, Catch, Decision 1...), two to a row on wider screens. */
export function Beats({ fields, className = "sm:grid-cols-2" }: { fields: Field[]; className?: string }) {
  return (
    <dl className={`grid gap-x-8 gap-y-6 ${className}`}>
      {fields.map((f) => (
        <div key={f.label} className="border-t border-line pt-3">
          <dt className="label text-mute">{f.label}</dt>
          <dd className="mt-2 text-[0.9375rem] leading-[1.55]">
            <Rich text={f.text} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
