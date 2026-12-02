import cn from "classnames";

import { Markdown } from "~components";

import { UniformOptionPhoto } from "../UniformOptionPhoto";
import { WIDE_ROW_COUNT } from "./UniformGroupBlock.constants";
import styles from "./UniformGroupBlock.module.scss";
import type { UniformGroupBlockProps } from "./UniformGroupBlock.types";

export const UniformGroupBlock = (props: UniformGroupBlockProps) => {
  const { group } = props;
  const { label, rulesMd, options } = group;

  return (
    <div className={cn(styles.group, options.length === 0 && styles.textOnly)}>
      <div>
        <h3 className={styles.label}>{label}</h3>
        {rulesMd && <Markdown className={styles.rules} text={rulesMd} />}
      </div>
      {options.length > 0 && (
        <div className={cn(styles.photos, options.length === WIDE_ROW_COUNT && styles.five)}>
          {options.map((option) => (
            <UniformOptionPhoto key={option.id} option={option} />
          ))}
        </div>
      )}
    </div>
  );
};
