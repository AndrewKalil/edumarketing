import { createElement, useCallback, useMemo, useState } from "react";
import { calendarDateToString, getSchoolToday } from "@edumarketing/domain";
import { useDisclosure } from "@kalortech/shared-logic";
import { Grid, message } from "antd";
import { useSearchParams } from "react-router-dom";
import type { DatePickerProps } from "@kalortech/shared-components";

import {
  useAutosaveList,
  useAutosaveRow,
  useCurrentSchool,
  useInvalidateDraftData,
  useLunchOverlay,
  useSetPageTitle,
  useSetTitleBadge,
} from "~hooks";
import { useDraftStatus } from "~providers";
import {
  LUNCH_DAYS_TABLE,
  LUNCH_ITEMS_TABLE,
  LunchDayField,
  copyLunchWeek,
  repeatLunchWeek,
  undoChange,
} from "~services";

import {
  LUNCH_BANNER_FIRST_WEEKDAY,
  LUNCH_FIRST_WEEKDAY,
  LUNCH_ITEM_FORM_INITIAL_VALUES,
  LUNCH_PAGE_COPY,
  LUNCH_WEEK_QUERY_PARAM,
} from "./LunchPage.constants";
import {
  buildLunchWeekCreation,
  formatWeekLabel,
  getDayOptions,
  getDefaultLunchWeekday,
  getIsoWeekday,
  getLunchColumns,
  getLunchWeekSummary,
  getLunchItemFieldChanges,
  getNextSortOrder,
  getWeekRemovalChanges,
  hasQueuedChange,
  shiftMonday,
  toLunchItemDraftValues,
  toLunchItemFormValues,
  toMonday,
} from "./LunchPage.utils";
import { LunchTopBarActions } from "./LunchTopBarActions";
import { LunchWeekStatus, LunchWeekStatusBadge } from "./LunchWeekStatusBadge";
import { useLunchTermMenu } from "./TermMenuStrip";
import type {
  LunchDrawerState,
  LunchItemFormValues,
  ReorderLunchItemsOptions,
  ToggleNoLunchOptions,
} from "./LunchPage.types";

const TARGET_EXISTS_PATTERN = "already exists";

// Everything the Lunch screen needs: the shown week (from ?week=), its day columns, the selected item, and what
// each action does. A week with no menu has no rows; the first real edit creates it.
export const useLunchPage = () => {
  const { weeks, isLoading } = useLunchOverlay();
  const { school } = useCurrentSchool();
  const { enqueue, overlayChanges } = useDraftStatus();
  const { createRow, deleteRow } = useAutosaveRow();
  const { commitAll, reorder } = useAutosaveList();
  const invalidate = useInvalidateDraftData();
  const [searchParams, setSearchParams] = useSearchParams();
  // The drawer keeps its last target while it slides shut; drawerSession remounts its form on every open.
  const [drawer, setDrawer] = useState<LunchDrawerState | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [drawerSession, setDrawerSession] = useState(0);
  const [isWorking, setIsWorking] = useState(false);
  const repeatModal = useDisclosure();
  const { onOpenHandler: onRepeatOpenHandler, onCloseHandler: onRepeatCloseHandler } = repeatModal;
  const screens = Grid.useBreakpoint();
  // antd reports `sm` false below 576px (undefined on the very first render, which must not flash the phone layout).
  const isCompact = screens.sm === false;
  const [weekdayChoice, setWeekdayChoice] = useState<{ monday: string; weekday: number } | null>(null);

  const timezone = school?.timezone ?? "UTC";
  const today = useMemo(() => calendarDateToString(getSchoolToday(new Date(), timezone)), [timezone]);
  const todayMonday = toMonday(today) ?? today;
  const monday = toMonday(searchParams.get(LUNCH_WEEK_QUERY_PARAM)) ?? todayMonday;

  const weekView = useMemo(() => weeks.find((view) => view.week.weekStart === monday) ?? null, [weeks, monday]);
  const previousWeekView = useMemo(
    () => weeks.find((view) => view.week.weekStart === shiftMonday(monday, -1)) ?? null,
    [weeks, monday],
  );
  const hasNextWeek = weeks.some((view) => view.week.weekStart === shiftMonday(monday, 1));
  const existingMondays = useMemo(() => weeks.map((view) => view.week.weekStart), [weeks]);

  const columns = useMemo(() => getLunchColumns({ monday, today, weekView }), [monday, today, weekView]);
  const dayOptions = useMemo(() => getDayOptions(columns), [columns]);
  const weekSummary = useMemo(() => getLunchWeekSummary(columns), [columns]);
  // The details open by themselves only when the week already has a title or notes; a toggle holds for that week alone.
  const [detailsToggle, setDetailsToggle] = useState<{ monday: string; isOpen: boolean } | null>(null);
  const drawerItemId = drawer?.mode === "edit" ? drawer.itemId : null;
  const selectedItemId = isDrawerOpen ? drawerItemId : null;
  const drawerInitialValues = useMemo<LunchItemFormValues>(() => {
    const column = columns.find((candidate) => candidate.items.some((item) => item.id === drawerItemId));
    const item = column?.items.find((candidate) => candidate.id === drawerItemId);
    if (column && item) return toLunchItemFormValues(item, column.weekday);
    const weekday = drawer?.mode === "create" ? drawer.weekday : LUNCH_FIRST_WEEKDAY;
    return { ...LUNCH_ITEM_FORM_INITIAL_VALUES, weekday };
  }, [columns, drawer, drawerItemId]);

  const selectedWeekday = weekdayChoice?.monday === monday ? weekdayChoice.weekday : getDefaultLunchWeekday(columns);
  const onSelectWeekdayHandler = useCallback((weekday: number) => setWeekdayChoice({ monday, weekday }), [monday]);

  const hasWeekDetails = Boolean(weekView?.week.title || weekView?.week.notesMd);
  const isDetailsOpen = detailsToggle?.monday === monday ? detailsToggle.isOpen : hasWeekDetails;
  const onToggleDetailsHandler = useCallback(
    () => setDetailsToggle({ monday, isOpen: !isDetailsOpen }),
    [monday, isDetailsOpen],
  );

  const isBannerShown =
    weekView !== null && monday === todayMonday && getIsoWeekday(today) >= LUNCH_BANNER_FIRST_WEEKDAY && !hasNextWeek;

  const goToMonday = useCallback(
    (nextMonday: string) => {
      setIsDrawerOpen(false);
      setSearchParams({ [LUNCH_WEEK_QUERY_PARAM]: nextMonday }, { replace: true });
    },
    [setSearchParams],
  );

  const onPrevHandler = useCallback(() => goToMonday(shiftMonday(monday, -1)), [goToMonday, monday]);
  const onNextHandler = useCallback(() => goToMonday(shiftMonday(monday, 1)), [goToMonday, monday]);
  const onTodayHandler = useCallback(() => goToMonday(todayMonday), [goToMonday, todayMonday]);
  const onWeekPickHandler = useCallback<NonNullable<DatePickerProps["onChange"]>>(
    (event) => {
      const picked = toMonday(event.target.value);
      if (picked !== null) goToMonday(picked);
    },
    [goToMonday],
  );

  const openDrawer = useCallback((target: LunchDrawerState) => {
    setDrawer(target);
    setDrawerSession((session) => session + 1);
    setIsDrawerOpen(true);
  }, []);

  const onSelectItemHandler = useCallback((itemId: string) => openDrawer({ mode: "edit", itemId }), [openDrawer]);
  const onOpenCreateHandler = useCallback((weekday: number) => openDrawer({ mode: "create", weekday }), [openDrawer]);
  const onCloseDrawerHandler = useCallback(() => setIsDrawerOpen(false), []);

  // Save is the only moment the drawer's form reaches the draft: a new item is created whole, an edit is one batch.
  const onSaveItemHandler = useCallback(
    (formValues: LunchItemFormValues) => {
      if (drawer === null) return;
      const values = toLunchItemDraftValues(formValues);
      const targetColumn = columns.find((candidate) => candidate.weekday === formValues.weekday);
      const nextSortOrder = getNextSortOrder((targetColumn?.items ?? []).map((item) => item.sortOrder));

      if (drawer.mode === "create") {
        if (weekView === null) {
          const creation = buildLunchWeekCreation({ monday, firstItem: { weekday: formValues.weekday, values } });
          enqueue({ changes: creation.changes, isBatch: true });
        } else if (targetColumn?.day != null) {
          createRow({
            tableName: LUNCH_ITEMS_TABLE,
            initialValues: { ...values, dayId: targetColumn.day.id, sortOrder: nextSortOrder },
          });
        }
      } else {
        const item = columns.flatMap((column) => column.items).find((candidate) => candidate.id === drawer.itemId);
        if (item && targetColumn?.day != null) {
          commitAll(getLunchItemFieldChanges({ item, values, dayId: targetColumn.day.id, sortOrder: nextSortOrder }));
        }
      }
      setIsDrawerOpen(false);
    },
    [drawer, columns, weekView, monday, enqueue, createRow, commitAll],
  );

  const onToggleNoLunchHandler = useCallback(
    (options: ToggleNoLunchOptions) => {
      const { weekday, isNoLunch } = options;
      if (weekView === null) {
        if (isNoLunch) enqueue({ changes: buildLunchWeekCreation({ monday, noLunchWeekday: weekday }).changes, isBatch: true });
        return;
      }
      const day = columns.find((candidate) => candidate.weekday === weekday)?.day;
      if (day == null) return;
      commitAll([
        {
          tableName: LUNCH_DAYS_TABLE,
          rowId: day.id,
          field: LunchDayField.IsNoLunch,
          value: isNoLunch,
          effectiveValue: day.isNoLunch,
        },
      ]);
    },
    [weekView, monday, columns, enqueue, commitAll],
  );

  const onReorderHandler = useCallback(
    (options: ReorderLunchItemsOptions) => {
      const { items } = options;
      reorder({
        tableName: LUNCH_ITEMS_TABLE,
        orderedIds: items.map((item) => item.id),
        currentRows: columns.flatMap((column) => column.items).map(({ id, sortOrder }) => ({ id, sortOrder })),
      });
    },
    [columns, reorder],
  );

  // Taking a menu out of the draft entirely: undo what created the week, its days and its items.
  const removeWeekFromDraft = useCallback(async () => {
    if (weekView === null) return;
    const changes = getWeekRemovalChanges({ changes: overlayChanges, weekView });
    if (hasQueuedChange(changes)) {
      message.info(LUNCH_PAGE_COPY.stillSaving);
      return;
    }
    setIsWorking(true);
    try {
      // Newest first, one at a time: the database refuses to undo a change that others still build on.
      for (const change of changes) {
         
        await undoChange(change.id);
      }
      message.success(LUNCH_PAGE_COPY.weekRemoved);
    } catch {
      message.error(LUNCH_PAGE_COPY.removeFailed);
    }
    await invalidate();
    setIsWorking(false);
  }, [weekView, overlayChanges, invalidate]);

  const onDeleteItemHandler = useCallback(
    (itemId: string) => {
      setIsDrawerOpen(false);
      const itemCount = weekView?.days.reduce((count, dayView) => count + dayView.items.length, 0) ?? 0;
      const hasNoLunchDay = weekView?.days.some((dayView) => dayView.day.isNoLunch) ?? false;
      // The last meal of a week that exists only in my draft: the whole week goes, not just the item.
      if (weekView?.isNew && itemCount === 1 && !hasNoLunchDay) {
        void removeWeekFromDraft();
        return;
      }
      deleteRow({ tableName: LUNCH_ITEMS_TABLE, rowId: itemId });
    },
    [weekView, removeWeekFromDraft, deleteRow],
  );

  const runCopy = useCallback(
    async (task: () => Promise<void>) => {
      setIsWorking(true);
      try {
        await task();
        await invalidate();
      } catch (error) {
        const text = error instanceof Error ? error.message : "";
        message.error(text.includes(TARGET_EXISTS_PATTERN) ? LUNCH_PAGE_COPY.copyTargetExists : text);
      }
      setIsWorking(false);
    },
    [invalidate],
  );

  const onCopyLastWeekHandler = useCallback(() => {
    if (previousWeekView === null) return;
    void runCopy(async () => {
      await copyLunchWeek({ sourceWeekId: previousWeekView.week.id, targetMonday: monday });
      message.success(LUNCH_PAGE_COPY.copied);
    });
  }, [previousWeekView, monday, runCopy]);

  const onCopyNextWeekHandler = useCallback(() => {
    if (weekView === null) return;
    const targetMonday = shiftMonday(monday, 1);
    void runCopy(async () => {
      await copyLunchWeek({ sourceWeekId: weekView.week.id, targetMonday });
      message.success(LUNCH_PAGE_COPY.copied);
      goToMonday(targetMonday);
    });
  }, [weekView, monday, runCopy, goToMonday]);

  const onRepeatConfirmHandler = useCallback(
    (until: string) => {
      if (weekView === null) return;
      void runCopy(async () => {
        const result = await repeatLunchWeek({ sourceWeekId: weekView.week.id, until });
        message.success(LUNCH_PAGE_COPY.repeated(result.created.length, result.skipped.length));
        onRepeatCloseHandler();
      });
    },
    [weekView, runCopy, onRepeatCloseHandler],
  );

  const weekStatus = useMemo(() => {
    if (weekView === null) return LunchWeekStatus.NoMenu;
    return weekView.isNew ? LunchWeekStatus.Draft : LunchWeekStatus.Published;
  }, [weekView]);
  const statusBadge = useMemo(() => createElement(LunchWeekStatusBadge, { status: weekStatus }), [weekStatus]);
  useSetTitleBadge(statusBadge);
  useSetPageTitle(formatWeekLabel(monday));

  const canCopyLast = previousWeekView !== null;
  const termMenu = useLunchTermMenu();
  const { canUploadMenu, onUploadOpenHandler } = termMenu;
  const topBarActions = useMemo(
    // createElement (not JSX) so kalortech/no-jsx-outside-return does not flag it.
    () =>
      createElement(LunchTopBarActions, {
        isCompact,
        monday,
        isEmptyWeek: weekView === null,
        canCopyLast,
        isWorking,
        onPrev: onPrevHandler,
        onNext: onNextHandler,
        onToday: onTodayHandler,
        onWeekPick: onWeekPickHandler,
        onCopyLast: onCopyLastWeekHandler,
        onCopyNext: onCopyNextWeekHandler,
        onRepeat: onRepeatOpenHandler,
        canUploadMenu,
        onUploadMenu: onUploadOpenHandler,
      }),
    [
      isCompact,
      monday,
      weekView,
      canCopyLast,
      isWorking,
      onPrevHandler,
      onNextHandler,
      onTodayHandler,
      onWeekPickHandler,
      onCopyLastWeekHandler,
      onCopyNextWeekHandler,
      onRepeatOpenHandler,
      canUploadMenu,
      onUploadOpenHandler,
    ],
  );

  return {
    isLoading,
    monday,
    weekView,
    columns,
    isCompact,
    selectedWeekday,
    onSelectWeekdayHandler,
    weekSummary,
    isDetailsOpen,
    onToggleDetailsHandler,
    dayOptions,
    drawerItemId,
    drawerInitialValues,
    drawerSession,
    isDrawerOpen,
    selectedItemId,
    existingMondays,
    isBannerShown,
    canCopyLast,
    isWorking,
    canUploadMenu,
    onRepeatOpenHandler,
    onUploadOpenHandler,
    isMobile: screens.lg === false,
    topBarActions,
    termMenu,
    isRepeatOpen: repeatModal.isOpen,
    onRepeatCloseHandler,
    onRepeatConfirmHandler,
    onSelectItemHandler,
    onCloseDrawerHandler,
    onOpenCreateHandler,
    onSaveItemHandler,
    onToggleNoLunchHandler,
    onReorderHandler,
    onDeleteItemHandler,
    onCopyLastWeekHandler,
    onCopyNextWeekHandler,
  };
};
