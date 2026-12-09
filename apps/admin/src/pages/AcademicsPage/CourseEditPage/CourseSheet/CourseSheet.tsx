import type { CourseSheetProps } from "./CourseSheet.types";

// A white, rounded sheet with a quiet title, matching the rest of Academics.
export const CourseSheet = (props: CourseSheetProps) => {
  const { title, subtitle, children } = props;

  return (
    <section className="flex min-w-0 flex-col gap-5 rounded-2xl bg-[color:var(--color-white)] p-4 md:p-6">
      <header className="flex flex-col gap-1">
        <h2 className="m-0 text-base font-semibold text-[color:var(--color-ink)]">{title}</h2>
        {subtitle && <p className="m-0 text-sm text-[color:var(--color-muted)]">{subtitle}</p>}
      </header>
      {children}
    </section>
  );
};
