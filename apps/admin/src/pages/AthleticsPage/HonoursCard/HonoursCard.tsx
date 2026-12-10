import { Button } from "antd";
import { Plus } from "lucide-react";

import { AthleticsEmptyState } from "../AthleticsEmptyState";
import { ATHLETICS_EMPTY_COPY, ATHLETICS_PAGE_COPY, ATHLETICS_SMALL_ICON_SIZE } from "../AthleticsPage.constants";
import { HonourYearGroup } from "../HonourYearGroup";
import type { HonoursCardProps } from "./HonoursCard.types";

// The honours as a ledger: years newest first, each with its achievements. New honours start in the newest year.
export const HonoursCard = (props: HonoursCardProps) => {
  const { groups, onAdd, onReorder, onArchive } = props;

  return (
    <section className="flex min-w-0 flex-col gap-4 rounded-2xl bg-[color:var(--color-white)] p-4 md:p-5">
      <h2 className="m-0 text-base font-semibold text-[color:var(--color-ink)]">{ATHLETICS_PAGE_COPY.honoursTitle}</h2>
      {groups.length === 0 ? (
        <AthleticsEmptyState
          title={ATHLETICS_EMPTY_COPY.honoursTitle}
          hint={ATHLETICS_EMPTY_COPY.honoursHint}
          actionLabel={ATHLETICS_EMPTY_COPY.addHonour}
          onAction={onAdd}
        />
      ) : (
        <>
          <div className="flex flex-col gap-6">
            {groups.map((group) => (
              <HonourYearGroup
                key={group.yearLabel}
                yearLabel={group.yearLabel}
                honours={group.honours}
                onReorder={onReorder}
                onArchive={onArchive}
              />
            ))}
          </div>
          <div>
            <Button icon={<Plus size={ATHLETICS_SMALL_ICON_SIZE} aria-hidden="true" />} onClick={onAdd}>
              {ATHLETICS_PAGE_COPY.addHonour}
            </Button>
          </div>
        </>
      )}
    </section>
  );
};
