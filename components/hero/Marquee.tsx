/** Slow marquee of outlined competency titles. The second copy only exists to make the loop seamless. */
export function Marquee({ items }: { items: readonly string[] }) {
  const list = (hidden: boolean) => (
    <ul className="marquee-list" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item} className="flex items-center gap-[inherit]">
          <span className="marquee-item text-outline">{item}</span>
          <span aria-hidden="true" className="size-2 flex-none bg-signal" />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="marquee border-t border-line">
      <div className="marquee-track">
        {list(false)}
        {list(true)}
      </div>
    </div>
  );
}
