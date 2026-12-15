import type { LensTag as LensTagData } from "@/content/content";

export function LensTag({ tag, className = "" }: { tag: LensTagData; className?: string }) {
  return (
    <aside className={`lens-tag ${className}`} aria-label="Marketing lens">
      <p>
        <strong>{tag.concept}</strong>
        {tag.rest}
      </p>
    </aside>
  );
}
