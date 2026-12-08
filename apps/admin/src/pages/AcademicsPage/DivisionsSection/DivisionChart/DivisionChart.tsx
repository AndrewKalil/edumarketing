import cn from "classnames";

import { DivisionNode } from "../DivisionNode";
import styles from "./DivisionChart.module.scss";
import type { DivisionChartProps } from "./DivisionChart.types";

// The division tree as a pyramid: each level a row of cards, children drawn under their parent.
export const DivisionChart = (props: DivisionChartProps) => {
  const { nodes, views, selectedId, isReadOnly, isRoot, onSelect, onInsert } = props;
  const branches = nodes.flatMap((node) => {
    const view = views.get(node.division.id);
    return view ? [{ node, view }] : [];
  });

  return (
    <ul className={cn(styles.tree, isRoot && styles.root)}>
      {branches.map(({ node, view }) => (
          <li key={node.division.id} className={styles.branch}>
            <DivisionNode
              view={view}
              isSelected={selectedId === node.division.id}
              isReadOnly={isReadOnly}
              onSelect={onSelect}
              onInsert={onInsert}
            />
            {node.children.length > 0 && (
              <DivisionChart
                nodes={node.children}
                views={views}
                selectedId={selectedId}
                isReadOnly={isReadOnly}
                onSelect={onSelect}
                onInsert={onInsert}
              />
            )}
          </li>
      ))}
    </ul>
  );
};
