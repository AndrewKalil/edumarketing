import { ArrowRight } from "lucide-react";

import { ARROW_ICON_SIZE } from "./ColourChange.constants";
import { ColourSwatch } from "./ColourSwatch";
import type { ColourChangeProps } from "./ColourChange.types";

export const ColourChange = (props: ColourChangeProps) => {
  const { difference } = props;
  const { label, from, to } = difference;

  return (
    <span className="flex flex-wrap items-center gap-2 text-[color:var(--color-ink-2)]">
      {label}
      <ColourSwatch colour={from} />
      <ArrowRight size={ARROW_ICON_SIZE} aria-label="changed to" />
      <ColourSwatch colour={to} />
    </span>
  );
};
