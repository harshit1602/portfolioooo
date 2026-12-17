import { outside } from "@/content/content";
import { Interests } from "@/components/interests/Interests";
import { SectionTitle } from "@/components/ui/SectionHead";
import { PhotoLoop } from "./PhotoLoop";
import { RolePasses } from "./RolePasses";

/** Life outside work: photos as they were taken, the roles as event passes, then what I'm into. */
export function Outside() {
  const { roles, interests } = outside;
  return (
    <section id={outside.id} aria-labelledby="outside-title" className="py-[var(--section)]">
      <div className="wrap">
        <SectionTitle num="04" id="outside-title">
          {outside.heading}
        </SectionTitle>
      </div>

      <PhotoLoop />

      <div className="wrap mt-14 md:mt-20">
        <h3 className="label border-b border-fg/40 pb-4 font-normal! text-mute">{roles.heading}</h3>
        <RolePasses />
        <h3 className="label mt-16 font-normal! text-mute md:mt-24">{interests.heading}</h3>
        <Interests />
      </div>
    </section>
  );
}
