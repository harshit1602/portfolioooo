import { story } from "@/content/content";
import { Frame } from "@/components/file/Frame";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { StoryMotion } from "./StoryMotion";

/** One narrow column, broken by a wide serif pull quote. */
export function Story() {
  const [first, ...rest] = story.paragraphs;
  return (
    <Frame id={story.id} titleId="story-title" note={story.note} tone="paper" place="right" className="wrap py-[var(--section)]">
      <SectionTitle id="story-title">
        {story.heading}
      </SectionTitle>

      <div className="grid-12 mt-14 md:mt-20">
        <p className="col-span-12 md:col-span-7 md:col-start-4 lg:col-span-5 lg:col-start-5">{first}</p>
        <blockquote className="col-span-12 my-14 md:col-span-10 md:col-start-2 md:my-20">
          <p id="story-quote" className="font-serif text-[clamp(2.5rem,4.4vw,4.25rem)] leading-[1] italic">
            <span className="-ml-[0.4em] inline-block w-[0.4em] text-rust" aria-hidden="true">
              “
            </span>
            {story.pull.split(" ").map((word, i) => (
              <span key={i} className="story-word">
                {i > 0 && " "}
                {word}
              </span>
            ))}
            <span className="text-rust" aria-hidden="true">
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
      <StoryMotion />
    </Frame>
  );
}
