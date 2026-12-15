import Image from "next/image";
import { outside, type OutsideItem } from "@/content/content";

const { items, carousel } = outside;

function Card({ item, copy }: { item: OutsideItem; copy: boolean }) {
  return (
    <li className="ocard" tabIndex={copy ? -1 : 0} aria-hidden={copy || undefined}>
      <Image
        src={item.image}
        alt=""
        fill
        sizes="(min-width: 640px) 520px, 84vw"
        draggable={false}
        className="ocard-img object-cover"
        style={{ objectPosition: item.focus ?? "50% 50%" }}
      />
      <span className="ocard-fade" aria-hidden="true" />
      <div className="ocard-text">
        <h3 className="font-display text-[1.25rem] leading-[1.05] font-bold tracking-[-0.02em] md:text-[1.625rem]">{item.title}</h3>
        <div className="ocard-sub">
          <p className="pt-2 text-[0.875rem] leading-[1.45] text-paper/85 md:pt-3 md:text-[0.9375rem]">{item.text}</p>
        </div>
      </div>
    </li>
  );
}

/**
 * Photo cards in an endless sideways loop, all CSS. The second copy of the list is hidden from
 * screen readers and the keyboard; it only fills the seam.
 */
export function OutsideCarousel() {
  return (
    <div className="loop mt-10 md:mt-14" role="region" aria-label={carousel.label}>
      <ul className="loop-track">
        {items.map((item) => (
          <Card key={item.title} item={item} copy={false} />
        ))}
        {items.map((item) => (
          <Card key={`${item.title}-copy`} item={item} copy />
        ))}
      </ul>
    </div>
  );
}
