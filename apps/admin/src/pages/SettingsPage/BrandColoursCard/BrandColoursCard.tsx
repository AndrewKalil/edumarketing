import { Alert, Button, Tooltip } from "antd";
import { RotateCcw, X } from "lucide-react";

import { CardSection } from "~components";

import { AdjustmentNote } from "./AdjustmentNote";
import {
  ACCENT_FIELD_NAME,
  BRAND_COLOURS_CARD_COPY,
  PRIMARY_FIELD_NAME,
  REMOVE_ICON_SIZE,
} from "./BrandColoursCard.constants";
import { useBrandColoursCard } from "./BrandColoursCard.hooks";
import { BrandPreview } from "./BrandPreview";
import { ColourField } from "./ColourField";
import { TokenDisclosure } from "./TokenDisclosure";
import type { BrandColoursCardProps } from "./BrandColoursCard.types";

// The school's two brand colours; every other colour is derived from them.
export const BrandColoursCard = (props: BrandColoursCardProps) => {
  const {
    shown,
    tokens,
    adjustments,
    problems,
    isReadOnly,
    canReset,
    onPickPrimaryHandler,
    onPickAccentHandler,
    onPickerCloseHandler,
    onRemoveAccentHandler,
    onResetHandler,
  } = useBrandColoursCard(props);

  return (
    <CardSection title={BRAND_COLOURS_CARD_COPY.title} description={BRAND_COLOURS_CARD_COPY.description}>
      <div className="flex flex-wrap items-start gap-8">
        <div>
          <ColourField
            label={BRAND_COLOURS_CARD_COPY.primary}
            name={PRIMARY_FIELD_NAME}
            value={shown.primary}
            isReadOnly={isReadOnly}
            onPick={onPickPrimaryHandler}
            onClose={onPickerCloseHandler}
          />
        </div>
        <div className="flex items-end gap-1">
          <ColourField
            label={BRAND_COLOURS_CARD_COPY.accent}
            name={ACCENT_FIELD_NAME}
            value={shown.accent}
            isReadOnly={isReadOnly}
            onPick={onPickAccentHandler}
            onClose={onPickerCloseHandler}
          />
          {shown.accent !== null && !isReadOnly ? (
            <Tooltip title={BRAND_COLOURS_CARD_COPY.removeAccent}>
              <Button
                type="text"
                aria-label={BRAND_COLOURS_CARD_COPY.removeAccent}
                icon={<X size={REMOVE_ICON_SIZE} />}
                onClick={onRemoveAccentHandler}
              />
            </Tooltip>
          ) : null}
        </div>
      </div>
      <p className="m-0 text-sm text-[color:var(--color-muted)]">{BRAND_COLOURS_CARD_COPY.accentHelp}</p>
      {problems.length > 0 ? <Alert type="error" showIcon title={BRAND_COLOURS_CARD_COPY.problems} /> : null}
      <AdjustmentNote adjustments={adjustments} />
      <BrandPreview tokens={tokens} />
      <TokenDisclosure tokens={tokens} isPassing={problems.length === 0} />
      {canReset && !isReadOnly ? (
        <Button className="self-start" icon={<RotateCcw size={REMOVE_ICON_SIZE} />} onClick={onResetHandler}>
          {BRAND_COLOURS_CARD_COPY.reset}
        </Button>
      ) : null}
    </CardSection>
  );
};
