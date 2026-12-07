import { Button, Steps } from "antd";
import { Link } from "react-router-dom";

import { AppRoute } from "~constants";

import { BrandStep } from "./BrandStep";
import { ConfirmStep } from "./ConfirmStep";
import { CREATE_SCHOOL_COPY } from "./CreateSchoolPage.constants";
import { useCreateSchoolPage } from "./CreateSchoolPage.hooks";
import { CreateSchoolStep } from "./CreateSchoolPage.types";
import { FirstAdminStep } from "./FirstAdminStep";
import { SchoolDetailsStep } from "./SchoolDetailsStep";
import { SuccessStep } from "./SuccessStep";

// Four steps; the school and its first admin's invitation are created only on the last one.
export const CreateSchoolPage = () => {
  const {
    step,
    result,
    values,
    errors,
    theme,
    isChecking,
    isCreating,
    onChange,
    onPickPrimaryHandler,
    onPickAccentHandler,
    onRemoveAccentHandler,
    onPickerCloseHandler,
    onNextHandler,
    onBackHandler,
    onConfirmHandler,
  } = useCreateSchoolPage();

  if (result) return <SuccessStep result={result} />;

  const { name, shortName, slug, plan, timezone, hostname } = values;
  const { brandPrimary, brandAccent, wordmarkLine1, wordmarkLine2 } = values;
  const { adminEmail, adminName, yearLabel, yearStartsOn, yearEndsOn } = values;
  const { name: nameError, shortName: shortNameError, slug: slugError, timezone: timezoneError, hostname: hostnameError } = errors;
  const { brandPrimary: brandError, wordmarkLine1: wordmarkError } = errors;
  const { adminEmail: emailError, yearLabel: yearLabelError, yearStartsOn: startsError, yearEndsOn: endsError } = errors;

  return (
    <div className="flex max-w-3xl flex-col gap-6">
      <Steps current={step} size="small" items={CREATE_SCHOOL_COPY.steps.map((title) => ({ title }))} />
      {step === CreateSchoolStep.Details ? (
        <SchoolDetailsStep
          values={{ name, shortName, slug, plan, timezone, hostname }}
          errors={{
            name: nameError,
            shortName: shortNameError,
            slug: slugError,
            timezone: timezoneError,
            hostname: hostnameError,
          }}
          onChange={onChange}
        />
      ) : null}
      {step === CreateSchoolStep.Brand ? (
        <BrandStep
          values={{ brandPrimary, brandAccent, wordmarkLine1, wordmarkLine2 }}
          errors={{ brandPrimary: brandError, wordmarkLine1: wordmarkError }}
          theme={theme}
          onChange={onChange}
          onPickPrimary={onPickPrimaryHandler}
          onPickAccent={onPickAccentHandler}
          onRemoveAccent={onRemoveAccentHandler}
          onPickerClose={onPickerCloseHandler}
        />
      ) : null}
      {step === CreateSchoolStep.FirstAdmin ? (
        <FirstAdminStep
          values={{ adminEmail, adminName, yearLabel, yearStartsOn, yearEndsOn }}
          errors={{ adminEmail: emailError, yearLabel: yearLabelError, yearStartsOn: startsError, yearEndsOn: endsError }}
          onChange={onChange}
        />
      ) : null}
      {step === CreateSchoolStep.Confirm ? <ConfirmStep values={values} /> : null}
      <div className="flex items-center gap-3">
        {step > CreateSchoolStep.Details ? (
          <Button onClick={onBackHandler} disabled={isCreating}>
            {CREATE_SCHOOL_COPY.back}
          </Button>
        ) : (
          <Link to={AppRoute.PlatformSchools}>
            <Button>{CREATE_SCHOOL_COPY.cancel}</Button>
          </Link>
        )}
        {step < CreateSchoolStep.Confirm ? (
          <Button type="primary" loading={isChecking} onClick={onNextHandler}>
            {CREATE_SCHOOL_COPY.next}
          </Button>
        ) : (
          <Button type="primary" loading={isCreating} onClick={onConfirmHandler}>
            {isCreating ? CREATE_SCHOOL_COPY.creating : CREATE_SCHOOL_COPY.create}
          </Button>
        )}
      </div>
    </div>
  );
};
