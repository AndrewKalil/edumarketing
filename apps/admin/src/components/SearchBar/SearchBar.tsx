import { Input } from "@kalortech/shared-components";
import cn from "classnames";
import { Search } from "lucide-react";

import { SEARCH_BAR_ICON_SIZE } from "./SearchBar.constants";
import styles from "./SearchBar.module.scss";
import type { SearchBarProps } from "./SearchBar.types";

// A rounded, filled search field with a leading magnifier and a clear button.
export const SearchBar = (props: SearchBarProps) => {
  const { value, placeholder, onChange, className } = props;

  return (
    <Input
      className={cn(styles.root, className)}
      variant="filled"
      allowClear
      aria-label={placeholder}
      placeholder={placeholder}
      prefix={<Search size={SEARCH_BAR_ICON_SIZE} aria-hidden="true" />}
      value={value}
      onChange={onChange}
    />
  );
};
