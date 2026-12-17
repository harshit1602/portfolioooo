import { outside } from "@/content/content";
import { Interests } from "@/components/interests/Interests";
import { Frame } from "@/components/file/Frame";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { PhotoLoop } from "./PhotoLoop";
import { RolePasses } from "./RolePasses";

/** Life outside work: photos as they were taken, the roles as event passes, then what I'm into. */
export function Outside() {
  const { roles, interests } = outside;
  return (
    <Frame id={outside.id} titleId="outside-title" className="py-[var(--section)]">
      <div className="wrap">
        <SectionTitle id="outside-title">{outside.heading}</SectionTitle>
      </div>

      <PhotoLoop />

      <div className="wrap mt-14 md:mt-20">
        <h3 className="label border-b border-fg/40 pb-4 font-normal! text-mute">{roles.heading}</h3>
        <RolePasses />
        <h3 className="label mt-16 font-normal! text-mute md:mt-24">{interests.heading}</h3>
        <Interests />
      </div>
    </Frame>
  );
}
