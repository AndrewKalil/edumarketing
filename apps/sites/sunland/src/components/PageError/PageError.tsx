import { ErrorBlock } from "../ErrorBlock";
import { Section } from "../Section";
import { onReloadHandler } from "./PageError.utils";

// The route's error screen, inside the site shell.
export const PageError = () => (
  <Section>
    <ErrorBlock onRetry={onReloadHandler} />
  </Section>
);
