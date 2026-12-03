import { NO_COLOUR_LABEL } from "./ColourSwatch.constants";
import type { ColourSwatchProps } from "./ColourSwatch.types";

export const ColourSwatch = (props: ColourSwatchProps) => {
  const { colour } = props;

  return (
    <span className="inline-flex items-center gap-1">
      {colour ? (
        <span
          className="h-4 w-4 rounded border border-solid border-[color:var(--color-line)]"
          style={{ backgroundColor: colour }}
        />
      ) : null}
      {colour ?? NO_COLOUR_LABEL}
    </span>
  );
};
