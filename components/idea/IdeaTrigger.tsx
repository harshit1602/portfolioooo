import { IDEA_PANEL_ID } from "./IdeaPanel";

type Props = React.ComponentProps<"button">;

/** Opens the idea panel through the native popover API, so it works before hydration and without JS. */
export function IdeaTrigger({ className = "btn btn-primary", ...rest }: Props) {
  return (
    <button type="button" popoverTarget={IDEA_PANEL_ID} data-cursor="open" className={className} {...rest} />
  );
}
