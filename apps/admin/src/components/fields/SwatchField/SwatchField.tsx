import { Tooltip } from "antd";
import cn from "classnames";
import { Check } from "lucide-react";
import type { CSSProperties } from "react";

import { SWATCH_FIELD_CHECK_SIZE, SWATCH_FIELD_COLOURS, SWATCH_FIELD_GROUP_LABEL, SWATCH_FIELD_LABELS } from "./SwatchField.constants";
import { useSwatchField } from "./SwatchField.hooks";
import styles from "./SwatchField.module.scss";
import type { SwatchFieldProps } from "./SwatchField.types";

// The 12 category colours as a radio group of tinted swatches; Brand and Accent follow the school's colours.
export const SwatchField = (props: SwatchFieldProps) => {
  const { id, isReadOnly } = props;
  const { groupRef, selectedColour, tabStopColour, onSwatchClickHandler, onGroupKeyDownHandler } = useSwatchField(props);

  return (
    <div ref={groupRef} id={id} role="radiogroup" aria-label={SWATCH_FIELD_GROUP_LABEL} className={styles.group} onKeyDown={onGroupKeyDownHandler}>
      {SWATCH_FIELD_COLOURS.map((colour) => {
        const isSelected = colour === selectedColour;
        const swatchStyle = {
          "--swatch-bg": `var(--category-${colour}-bg)`,
          "--swatch-fg": `var(--category-${colour}-fg)`,
        } as CSSProperties;

        return (
          <Tooltip key={colour} title={SWATCH_FIELD_LABELS[colour]}>
            <button
              type="button"
              role="radio"
              value={colour}
              aria-checked={isSelected}
              aria-label={SWATCH_FIELD_LABELS[colour]}
              tabIndex={isReadOnly || colour !== tabStopColour ? -1 : 0}
              disabled={isReadOnly}
              className={cn(styles.swatch, isSelected && styles.selected)}
              style={swatchStyle}
              onClick={onSwatchClickHandler}
            >
              {isSelected && <Check size={SWATCH_FIELD_CHECK_SIZE} aria-hidden="true" />}
            </button>
          </Tooltip>
        );
      })}
    </div>
  );
};
