import cn from "classnames";

import { CONTACT_FORM_COPY } from "~constants/copy/contact";
import ui from "~styles/ui.module.scss";

import { ContactField } from "./ContactField";
import { CONTACT_MESSAGE_ROWS } from "./ContactForm.constants";
import { useContactForm } from "./ContactForm.hooks";
import styles from "./ContactForm.module.scss";
import { ContactFormNotice } from "./ContactForm.types";
import { getFieldId } from "./ContactForm.utils";
import { FormSuccess } from "./FormSuccess";
import type { ContactFormProps } from "./ContactForm.types";

export const ContactForm = (props: ContactFormProps) => {
  const { topics, phone } = props;
  const { formik, issues, isSent, notice, isSubmitting, summaryRef, onSubmitHandler, onSendAnotherHandler } = useContactForm();
  const { values, errors, onChange } = formik;
  const { name, email, phone: phoneValue, topic, message, contactHpField } = values;
  const { fields } = CONTACT_FORM_COPY;
  const noticeText = notice === ContactFormNotice.RateLimited ? CONTACT_FORM_COPY.rateLimited : phone ? CONTACT_FORM_COPY.failedWithPhone(phone) : CONTACT_FORM_COPY.failedGeneric;

  return (
    <div className={styles.box}>
      <h2 className={cn(ui.h3Large, styles.title)}>{CONTACT_FORM_COPY.title}</h2>
      {isSent ? (
        <FormSuccess onSendAnother={onSendAnotherHandler} />
      ) : (
        <form noValidate onSubmit={onSubmitHandler}>
          {issues.length > 0 && (
            <div ref={summaryRef} className={styles.summary} role="alert" tabIndex={-1}>
              <p className={styles.summaryTitle}>{CONTACT_FORM_COPY.summary(issues.length)}</p>
              <ul className={styles.summaryList}>
                {issues.map((issue) => (
                  <li key={issue.name}>
                    <a href={`#${getFieldId(issue.name)}`}>{issue.message}</a>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <ContactField error={errors.name} id={getFieldId("name")} label={fields.name}>
            <input aria-describedby={errors.name ? `${getFieldId("name")}-error` : undefined} aria-invalid={Boolean(errors.name)} autoComplete="name" className={styles.control} id={getFieldId("name")} name="name" readOnly={isSubmitting} type="text" value={name} onChange={onChange} />
          </ContactField>
          <ContactField error={errors.email} id={getFieldId("email")} label={fields.email}>
            <input aria-describedby={errors.email ? `${getFieldId("email")}-error` : undefined} aria-invalid={Boolean(errors.email)} autoComplete="email" className={styles.control} id={getFieldId("email")} name="email" readOnly={isSubmitting} type="email" value={email} onChange={onChange} />
          </ContactField>
          <ContactField error={errors.phone} id={getFieldId("phone")} label={fields.phone}>
            <input aria-describedby={errors.phone ? `${getFieldId("phone")}-error` : undefined} aria-invalid={Boolean(errors.phone)} autoComplete="tel" className={styles.control} id={getFieldId("phone")} name="phone" readOnly={isSubmitting} type="tel" value={phoneValue} onChange={onChange} />
          </ContactField>
          <ContactField error={errors.topic} id={getFieldId("topic")} label={fields.topic}>
            <select aria-describedby={errors.topic ? `${getFieldId("topic")}-error` : undefined} aria-invalid={Boolean(errors.topic)} className={styles.control} disabled={isSubmitting} id={getFieldId("topic")} name="topic" value={topic} onChange={onChange}>
              <option value="">{CONTACT_FORM_COPY.topicPlaceholder}</option>
              {topics.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </ContactField>
          <ContactField error={errors.message} id={getFieldId("message")} label={fields.message}>
            <textarea aria-describedby={errors.message ? `${getFieldId("message")}-error` : undefined} aria-invalid={Boolean(errors.message)} className={styles.control} id={getFieldId("message")} name="message" readOnly={isSubmitting} rows={CONTACT_MESSAGE_ROWS} value={message} onChange={onChange} />
          </ContactField>
          <div aria-hidden="true" className={styles.honeypot}>
            <label htmlFor={getFieldId("contactHpField")}>{CONTACT_FORM_COPY.honeypot}</label>
            <input autoComplete="off" id={getFieldId("contactHpField")} name="contactHpField" tabIndex={-1} type="text" value={contactHpField} onChange={onChange} />
          </div>
          {notice !== ContactFormNotice.None && (
            <p className={styles.notice} role="alert">
              {noticeText}
            </p>
          )}
          <button className={cn(ui.button, ui.buttonFill)} disabled={isSubmitting} type="submit">
            {isSubmitting ? CONTACT_FORM_COPY.sending : CONTACT_FORM_COPY.submit}
          </button>
        </form>
      )}
    </div>
  );
};
