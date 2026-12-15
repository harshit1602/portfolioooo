import { Fragment } from "react";
import { TodoChip } from "./TodoChip";

type Fill = { href: string; label: string };

type Props = {
  text: string;
  /** Placeholders that become real links once their URL is set in content.ts, keyed by the bracket text. */
  fills?: Record<string, Fill>;
};

/** Renders copy, turning any [placeholder] into a TODO chip, or into a link if it has been filled. */
export function Rich({ text, fills = {} }: Props) {
  const parts = text.split(/(\[[^\]]+\])/);
  return (
    <>
      {parts.map((part, i) => {
        if (!(part.startsWith("[") && part.endsWith("]"))) return <Fragment key={i}>{part}</Fragment>;
        const key = part.slice(1, -1);
        const fill = fills[key];
        if (fill?.href) {
          return (
            <a key={i} href={fill.href} className="link font-semibold">
              {fill.label}
              <span aria-hidden="true"> ↗</span>
            </a>
          );
        }
        return <TodoChip key={i}>{key}</TodoChip>;
      })}
    </>
  );
}
