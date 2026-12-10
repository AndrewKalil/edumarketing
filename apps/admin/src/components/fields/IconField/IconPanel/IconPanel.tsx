import { Button } from "antd";

import { SearchBar } from "../../../SearchBar";
import { ICON_FIELD_COPY } from "../IconField.constants";
import { IconGrid } from "../IconGrid";
import { useIconPanel } from "./IconPanel.hooks";
import styles from "./IconPanel.module.scss";
import type { IconPanelProps } from "./IconPanel.types";

// Search box, icon grid and "Use default". Mounted only while the picker is open.
export const IconPanel = (props: IconPanelProps) => {
  const { value, onPick } = props;
  const { panelRef, query, results, onQueryChangeHandler, onClearHandler, onPanelKeyDownHandler, onSearchKeyDownHandler } =
    useIconPanel(props);

  return (
    <div ref={panelRef} className={styles.root} onKeyDown={onPanelKeyDownHandler}>
      <div onKeyDown={onSearchKeyDownHandler}>
        <SearchBar value={query} placeholder={ICON_FIELD_COPY.searchPlaceholder} onChange={onQueryChangeHandler} />
      </div>
      {results.length > 0 ? (
        <IconGrid icons={results} value={value} onPick={onPick} />
      ) : (
        <p className={styles.empty}>{ICON_FIELD_COPY.noMatch(query)}</p>
      )}
      <div className={styles.footer}>
        <Button type="text" onClick={onClearHandler}>
          {ICON_FIELD_COPY.useDefault}
        </Button>
      </div>
    </div>
  );
};
