import { Button, Steps } from "antd";

import { PageLoader } from "~components";

import { ChooseYear } from "./ChooseYear";
import { Confirm } from "./Confirm";
import { GalleryStep } from "./GalleryStep";
import { useYearRolloverPage } from "./hooks";
import { ReviewChanges } from "./ReviewChanges";
import { Success } from "./Success";
import { ThemeOfYear } from "./ThemeOfYear";
import { ROLLOVER_STEP_TITLES, YEAR_ROLLOVER_COPY } from "./YearRolloverPage.constants";
import { RolloverStep } from "./YearRolloverPage.types";

// Four or five steps that record the new school year into my draft. Nothing is live until it is published.
export const YearRolloverPage = () => {
  const {
    isLoading,
    isDone,
    step,
    visibleSteps,
    gallery,
    values,
    errors,
    currentYearLabel,
    preview,
    isPreviewLoading,
    isStarting,
    onChange,
    onNextHandler,
    onBackHandler,
    onConfirmHandler,
  } = useYearRolloverPage();

  if (isLoading) return <PageLoader label={YEAR_ROLLOVER_COPY.loading} />;

  const { label, startsOn, endsOn } = values;
  const { archiveStudents, archiveBookLists, copyTerms, makeCurrent, themeText, themeReference } = values;
  const { label: labelError, startsOn: startsOnError, endsOn: endsOnError } = errors;

  return isDone ? (
    <Success label={values.label} />
  ) : (
    <div className="flex max-w-3xl flex-col gap-6">
      <Steps
        current={visibleSteps.indexOf(step)}
        size="small"
        items={visibleSteps.map((visibleStep) => ({ title: ROLLOVER_STEP_TITLES[visibleStep] }))}
      />
      {step === RolloverStep.ChooseYear ? (
        <ChooseYear
          values={{ label, startsOn, endsOn }}
          errors={{ label: labelError, startsOn: startsOnError, endsOn: endsOnError }}
          onChange={onChange}
        />
      ) : null}
      {step === RolloverStep.Review ? (
        <ReviewChanges
          values={{ archiveStudents, archiveBookLists, copyTerms, makeCurrent }}
          currentYearLabel={currentYearLabel}
          preview={preview}
          isLoading={isPreviewLoading}
          onChange={onChange}
        />
      ) : null}
      {step === RolloverStep.Gallery ? (
        <GalleryStep
          photos={gallery.photos}
          choices={gallery.choices}
          currentYearLabel={currentYearLabel}
          onChoiceChange={gallery.onChoiceChange}
          onSetAll={gallery.onSetAll}
        />
      ) : null}
      {step === RolloverStep.Theme ? (
        <ThemeOfYear values={{ themeText, themeReference }} onChange={onChange} />
      ) : null}
      {step === RolloverStep.Confirm ? (
        <Confirm
          values={values}
          currentYearLabel={currentYearLabel}
          preview={preview}
        />
      ) : null}
      <div className="flex items-center gap-3">
        {step > RolloverStep.ChooseYear ? (
          <Button onClick={onBackHandler} disabled={isStarting}>
            {YEAR_ROLLOVER_COPY.back}
          </Button>
        ) : null}
        {step < RolloverStep.Confirm ? (
          <Button type="primary" onClick={onNextHandler}>
            {YEAR_ROLLOVER_COPY.next}
          </Button>
        ) : (
          <Button type="primary" loading={isStarting} onClick={onConfirmHandler}>
            {isStarting ? YEAR_ROLLOVER_COPY.creating : YEAR_ROLLOVER_COPY.confirm}
          </Button>
        )}
      </div>
    </div>
  );
};
