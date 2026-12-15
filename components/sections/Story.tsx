import { story } from "@/content/content";
import { SectionTitle } from "@/components/ui/SectionHead";

/** One narrow column, broken by a wide serif pull quote. */
export function Story() {
  const [first, ...rest] = story.paragraphs;
  return (
    <section id={story.id} aria-labelledby="story-title" className="wrap py-[var(--section)]">
      <SectionTitle num="10" lens={story.lens} id="story-title">
        {story.heading}
      </SectionTitle>

      <div className="grid-12 mt-14 md:mt-20">
        <p className="col-span-12 md:col-span-7 md:col-start-4 lg:col-span-5 lg:col-start-5">{first}</p>
        <blockquote className="col-span-12 my-14 md:col-span-10 md:col-start-2 md:my-20">
          <p className="font-serif text-[clamp(2.5rem,6vw,5.5rem)] leading-[1] italic">
            <span className="-ml-[0.4em] inline-block w-[0.4em] text-signal" aria-hidden="true">
              “
            </span>
            {story.pull}
            <span className="text-signal" aria-hidden="true">
              ”
            </span>
          </p>
        </blockquote>
        {rest.map((p) => (
          <p key={p} className="col-span-12 md:col-span-7 md:col-start-4 lg:col-span-5 lg:col-start-5">
            {p}
          </p>
        ))}
      </div>
    </section>
  );
}
