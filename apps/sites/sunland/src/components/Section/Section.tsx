import cn from "classnames";

import ui from "~styles/ui.module.scss";
import { Band } from "~utils";

import { BAND_CLASSES } from "./Section.constants";
import styles from "./Section.module.scss";
import type { SectionProps } from "./Section.types";

export const Section = (props: SectionProps) => {
  const { children, band = Band.White, id, className, isAfterHead, isCompact } = props;

  return (
    <section className={cn(styles.section, BAND_CLASSES[band], isAfterHead && styles.afterHead, isCompact && styles.compact)} id={id}>
      <div className={cn(ui.wrap, className)}>{children}</div>
    </section>
  );
};
