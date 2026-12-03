import { RGB_TOKEN_SUFFIX } from "../TokenDisclosure.constants";
import type { TokenListProps } from "./TokenList.types";

export const TokenList = (props: TokenListProps) => {
  const { tokens } = props;
  const entries = Object.entries(tokens).filter(([name]) => !name.endsWith(RGB_TOKEN_SUFFIX));

  return (
    <ul className="m-0 grid list-none gap-2 p-0 sm:grid-cols-2">
      {entries.map(([name, value]) => (
        <li key={name} className="flex items-center gap-2 text-sm text-[color:var(--color-ink-2)]">
          <span
            className="h-5 w-5 shrink-0 rounded border border-solid border-[color:var(--color-line)]"
            style={{ backgroundColor: value }}
          />
          <span className="min-w-0 truncate">{name.replace("--color-", "")}</span>
          <span className="ml-auto text-[color:var(--color-muted)]">{value}</span>
        </li>
      ))}
    </ul>
  );
};
