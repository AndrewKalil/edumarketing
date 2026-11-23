import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { DocumentType } from "@edumarketing/domain";
import { useQuery } from "@tanstack/react-query";

import { useAutosaveList, useAutosaveRow, useCurrentSchool, useDocumentOverlay } from "~hooks";
import { useOverlayRows } from "~providers";
import {
  UNIFORM_GROUPS_TABLE,
  UNIFORM_OPTIONS_TABLE,
  UNIFORMS_QUERY_KEYS,
  UniformGroupField,
  getUniformGroups,
  getUniformOptions,
} from "~services";
import type { UniformGroup, UniformOption } from "~services";

import { UNIFORM_NEW_LABEL } from "../UniformsPage.constants";
import {
  bySortOrder,
  getUniformInputId,
  groupOptionsByGroup,
  normalizeUniformGroup,
  normalizeUniformOption,
} from "../UniformsPage.utils";
import { useUniformOptionIssues } from "./useUniformOptionIssues";

// Live uniform rows plus my draft. Everything the page changes is a draft change; nothing here talks to the site.
export const useUniformsPage = () => {
  const { school } = useCurrentSchool();
  const schoolId = school?.id ?? "";
  const isEnabled = schoolId !== "";
  const { createRow, archiveRow, deleteRow } = useAutosaveRow();
  const { reorder } = useAutosaveList();
  const { entries: documentEntries } = useDocumentOverlay();
  const focusGroupIdRef = useRef<string | null>(null);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [openGroupId, setOpenGroupId] = useState<string | null>(null);

  const { data: liveGroups = [], isLoading: isLoadingGroups } = useQuery({
    queryKey: UNIFORMS_QUERY_KEYS.groups(schoolId),
    queryFn: () => getUniformGroups(schoolId),
    enabled: isEnabled,
    refetchOnWindowFocus: false,
  });
  const { data: liveOptions = [], isLoading: isLoadingOptions } = useQuery({
    queryKey: UNIFORMS_QUERY_KEYS.options(schoolId),
    queryFn: () => getUniformOptions(schoolId),
    enabled: isEnabled,
    refetchOnWindowFocus: false,
  });
  const groupRows = useOverlayRows<UniformGroup>({ liveRows: liveGroups, tableName: UNIFORM_GROUPS_TABLE, keyField: "id" });
  const optionRows = useOverlayRows<UniformOption>({ liveRows: liveOptions, tableName: UNIFORM_OPTIONS_TABLE, keyField: "id" });

  const allGroups = useMemo(
    () => groupRows.map((overlayRow) => ({ group: normalizeUniformGroup(overlayRow.row), isNew: overlayRow.isNew })),
    [groupRows],
  );
  const newGroupIds = useMemo(
    () => new Set(allGroups.filter((entry) => entry.isNew).map((entry) => entry.group.id)),
    [allGroups],
  );
  const groups = useMemo(
    () => allGroups.map((entry) => entry.group).filter((group) => group.archivedAt === null).sort(bySortOrder),
    [allGroups],
  );
  const optionsByGroup = useMemo(
    () => groupOptionsByGroup(optionRows.map((overlayRow) => normalizeUniformOption(overlayRow.row))),
    [optionRows],
  );

  const activeOptions = useMemo(
    () => groups.flatMap((group) => optionsByGroup.get(group.id) ?? []),
    [groups, optionsByGroup],
  );
  const { attentionCount } = useUniformOptionIssues(activeOptions);
  const selectedOption = useMemo(
    () => [...optionsByGroup.values()].flat().find((option) => option.id === selectedOptionId) ?? null,
    [optionsByGroup, selectedOptionId],
  );
  const guideDocument = useMemo(
    () =>
      documentEntries.find(
        (entry) => entry.document.type === DocumentType.UniformGuide && entry.document.archivedAt === null,
      )?.document ?? null,
    [documentEntries],
  );

  // A group added a moment ago gets focus in its name field once it is on screen.
  useEffect(() => {
    const groupId = focusGroupIdRef.current;
    if (groupId === null || !groups.some((group) => group.id === groupId)) return;
    focusGroupIdRef.current = null;
    document.getElementById(getUniformInputId(groupId, UniformGroupField.Label))?.focus();
  }, [groups, openGroupId]);

  // A new group opens straight away so its name can be typed.
  const onAddGroupHandler = useCallback(() => {
    const groupId = createRow({
      tableName: UNIFORM_GROUPS_TABLE,
      initialValues: { label: UNIFORM_NEW_LABEL, sortOrder: groups.length },
    });
    focusGroupIdRef.current = groupId;
    setOpenGroupId(groupId);
  }, [createRow, groups.length]);

  const onToggleGroupHandler = useCallback(
    (groupId: string) => setOpenGroupId((current) => (current === groupId ? null : groupId)),
    [],
  );

  // The new option opens in the dialog straight away so its caption and photo are filled in one go.
  const onAddOptionHandler = useCallback(
    (groupId: string) => {
      const optionId = createRow({
        tableName: UNIFORM_OPTIONS_TABLE,
        initialValues: { groupId, caption: "", sortOrder: (optionsByGroup.get(groupId) ?? []).length },
      });
      setSelectedOptionId(optionId);
    },
    [createRow, optionsByGroup],
  );

  const onReorderGroupsHandler = useCallback(
    (items: UniformGroup[]) =>
      reorder({
        tableName: UNIFORM_GROUPS_TABLE,
        orderedIds: items.map((item) => item.id),
        currentRows: groups.map((group) => ({ id: group.id, sortOrder: group.sortOrder })),
      }),
    [reorder, groups],
  );

  const onReorderOptionsHandler = useCallback(
    (groupId: string, items: UniformOption[]) =>
      reorder({
        tableName: UNIFORM_OPTIONS_TABLE,
        orderedIds: items.map((item) => item.id),
        currentRows: (optionsByGroup.get(groupId) ?? []).map((option) => ({ id: option.id, sortOrder: option.sortOrder })),
      }),
    [reorder, optionsByGroup],
  );

  // A group made in this draft is deleted; a live one is archived.
  const onArchiveGroupHandler = useCallback(
    (groupId: string) => {
      const target = { tableName: UNIFORM_GROUPS_TABLE, rowId: groupId };
      if (newGroupIds.has(groupId)) deleteRow(target);
      else archiveRow(target);
    },
    [newGroupIds, deleteRow, archiveRow],
  );

  const onDeleteOptionHandler = useCallback(
    (optionId: string) => {
      deleteRow({ tableName: UNIFORM_OPTIONS_TABLE, rowId: optionId });
      setSelectedOptionId((current) => (current === optionId ? null : current));
    },
    [deleteRow],
  );

  const onSelectOptionHandler = useCallback((optionId: string) => setSelectedOptionId(optionId), []);
  const onCloseOptionHandler = useCallback(() => setSelectedOptionId(null), []);

  return {
    isLoading: isLoadingGroups || isLoadingOptions,
    groups,
    optionsByGroup,
    openGroupId,
    attentionCount,
    selectedOption,
    guideDocument,
    onAddGroupHandler,
    onToggleGroupHandler,
    onAddOptionHandler,
    onReorderGroupsHandler,
    onReorderOptionsHandler,
    onArchiveGroupHandler,
    onDeleteOptionHandler,
    onSelectOptionHandler,
    onCloseOptionHandler,
  };
};
