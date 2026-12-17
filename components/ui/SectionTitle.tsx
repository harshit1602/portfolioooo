/** A section's heading, set large. */
export function SectionTitle({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="max-w-[14em] font-display text-section font-extrabold">
      {children}
    </h2>
  );
}
