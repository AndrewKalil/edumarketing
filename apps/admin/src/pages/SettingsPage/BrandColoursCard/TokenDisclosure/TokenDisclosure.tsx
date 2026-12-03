import { Collapse } from "antd";

import { TOKEN_DISCLOSURE_COPY, TOKEN_DISCLOSURE_KEY } from "./TokenDisclosure.constants";
import { TokenList } from "./TokenList";
import type { TokenDisclosureProps } from "./TokenDisclosure.types";

export const TokenDisclosure = (props: TokenDisclosureProps) => {
  const { tokens, isPassing } = props;
  return (
    <div className="flex flex-col gap-2">
      {isPassing ? <p className="m-0 text-sm text-[color:var(--color-muted)]">{TOKEN_DISCLOSURE_COPY.passing}</p> : null}
      <Collapse
        ghost
        items={[{ key: TOKEN_DISCLOSURE_KEY, label: TOKEN_DISCLOSURE_COPY.title, children: <TokenList tokens={tokens} /> }]}
      />
    </div>
  );
};
