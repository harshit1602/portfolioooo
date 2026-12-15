import { outside } from "@/content/content";
import { SectionTitle } from "@/components/ui/SectionHead";
import { Rich } from "@/components/ui/Rich";
import { OutsideCarousel } from "./OutsideCarousel";

/** Outside work as photo cards in a carousel, with the off-screen line under it. */
export function Outside() {
  return (
    <section id={outside.id} aria-labelledby="outside-title" className="py-[var(--section)]">
      <div className="wrap">
        <SectionTitle num="04" id="outside-title">
          {outside.heading}
        </SectionTitle>
      </div>
      <OutsideCarousel />
      <p className="wrap mt-10 text-mute">
        <Rich text={outside.offScreen} />
      </p>
    </section>
  );
}
