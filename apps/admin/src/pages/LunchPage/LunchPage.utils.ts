import {
  ChangeOp,
  InvalidCalendarDateError,
  LUNCH_WEEKDAYS,
  calendarDateToString,
  formatShortDate,
  getLunchDayDate,
  getMondayOfWeek,
  toCalendarDate,
} from "@edumarketing/domain";
import type { DraftChange, LunchItem } from "@edumarketing/domain";

import { LUNCH_DAYS_TABLE, LUNCH_ITEMS_TABLE, LUNCH_WEEKS_TABLE, LunchItemField, toSnakeCaseKeys } from "~services";
import type { AutosaveFieldChange } from "~hooks";
import type { DraftChangeInput } from "~services";

import {
  LUNCH_DATE_TIMEZONE,
  LUNCH_FIRST_WEEKDAY,
  LUNCH_SUNDAY_ISO_WEEKDAY,
  LUNCH_DAYS_PER_WEEK_STEP,
  LUNCH_ITEM_SORT_STEP,
  QUEUED_DRAFT_ID,
} from "./LunchPage.constants";
import type {
  BuildLunchWeekCreationOptions,
  GetLunchColumnsOptions,
  GetLunchItemFieldChangesOptions,
  GetWeekRemovalChangesOptions,
  LunchDayColumn,
  LunchDayOption,
  LunchItemDraftValues,
  LunchItemFormValues,
  LunchWeekCreation,
  LunchWeekSummary,
} from "./LunchPage.types";

// Monday of the week that holds the date (any weekday), or null when it is not a valid YYYY-MM-DD.
export const toMonday = (isoDate: string | null): string | null => {
  if (isoDate === null) return null;
  try {
    return calendarDateToString(getMondayOfWeek(toCalendarDate(isoDate)));
  } catch (error) {
    if (error instanceof InvalidCalendarDateError) return null;
    throw error;
  }
};

// The Monday `weeks` weeks after (or before, when negative) the given Monday.
export const shiftMonday = (monday: string, weeks: number): string =>
  getLunchDayDate(monday, weeks * LUNCH_DAYS_PER_WEEK_STEP + 1);

// 1 = Monday ... 7 = Sunday, for a YYYY-MM-DD date.
export const getIsoWeekday = (isoDate: string): number => {
  const dayIndex = new Date(`${isoDate}T00:00:00Z`).getUTCDay();
  return dayIndex === 0 ? LUNCH_SUNDAY_ISO_WEEKDAY : dayIndex;
};

export const formatDayLabel = (date: string): string => formatShortDate(date, LUNCH_DATE_TIMEZONE);

export const formatWeekLabel = (monday: string): string => `Week of ${formatDayLabel(monday)}`;

export const getLunchColumns = (options: GetLunchColumnsOptions): LunchDayColumn[] => {
  const { monday, today, weekView } = options;
  return LUNCH_WEEKDAYS.map((weekday) => {
    const date = getLunchDayDate(monday, weekday);
    const dayView = weekView?.days.find((candidate) => candidate.day.weekday === weekday);
    return {
      weekday,
      date,
      day: dayView?.day ?? null,
      items: dayView?.items ?? [],
      isToday: date === today,
    };
  });
};

// The tab a phone opens on: today's weekday when it is in the shown week, otherwise the first day.
export const getDefaultLunchWeekday = (columns: LunchDayColumn[]): number =>
  columns.find((column) => column.isToday)?.weekday ?? columns[0]?.weekday ?? LUNCH_FIRST_WEEKDAY;

export const getNextSortOrder = (sortOrders: number[]): number =>
  sortOrders.length === 0 ? 0 : Math.max(...sortOrders) + LUNCH_ITEM_SORT_STEP;

// A week has no rows until the first real edit; that edit creates the week, its five days and itself in one batch,
// because the database wants exactly five days and at least one meal or a No lunch day at publish.
export const buildLunchWeekCreation = (options: BuildLunchWeekCreationOptions): LunchWeekCreation => {
  const { monday, firstItem, noLunchWeekday } = options;
  const weekId = crypto.randomUUID();
  const dayIds = new Map<number, string>(LUNCH_WEEKDAYS.map((weekday) => [weekday, crypto.randomUUID()]));
  const itemId = firstItem ? crypto.randomUUID() : null;

  const changes: DraftChangeInput[] = [
    {
      op: ChangeOp.Create,
      tableName: LUNCH_WEEKS_TABLE,
      rowId: weekId,
      field: null,
      value: toSnakeCaseKeys({ weekStart: monday }),
    },
    ...LUNCH_WEEKDAYS.map(
      (weekday): DraftChangeInput => ({
        op: ChangeOp.Create,
        tableName: LUNCH_DAYS_TABLE,
        rowId: dayIds.get(weekday) ?? "",
        field: null,
        value: toSnakeCaseKeys({ weekId, weekday, isNoLunch: weekday === noLunchWeekday }),
      }),
    ),
  ];

  if (firstItem && itemId) {
    changes.push({
      op: ChangeOp.Create,
      tableName: LUNCH_ITEMS_TABLE,
      rowId: itemId,
      field: null,
      value: toSnakeCaseKeys({
        ...firstItem.values,
        dayId: dayIds.get(firstItem.weekday) ?? "",
        sortOrder: 0,
      }),
    });
  }

  return { changes, weekId, itemId };
};

// Every pending change that made this week, its days and its items (deleted ones included), newest first, so they
// can be undone one by one without any of them still having a dependent.
export const getWeekRemovalChanges = (options: GetWeekRemovalChangesOptions): DraftChange[] => {
  const { changes, weekView } = options;
  const dayIds = weekView.days.map((dayView) => dayView.day.id);
  const rowIds = new Set<string>([weekView.week.id, ...dayIds]);

  // Items are tied to their day through the create's value; deleted items are no longer in the view.
  changes
    .filter((change) => change.tableName === LUNCH_ITEMS_TABLE && change.op === `${ChangeOp.Create}`)
    .filter((change) => dayIds.some((dayId) => JSON.stringify(change.newValue ?? {}).includes(dayId)))
    .forEach((change) => rowIds.add(change.rowId));

  return changes.filter((change) => rowIds.has(change.rowId)).sort((first, second) => second.seq - first.seq);
};

export const hasQueuedChange = (changes: DraftChange[]): boolean =>
  changes.some((change) => change.draftId === QUEUED_DRAFT_ID);

export const getDayOptions = (columns: LunchDayColumn[]): LunchDayOption[] =>
  columns.map((column) => ({ value: column.weekday, label: formatDayLabel(column.date) }));

// The drawer's typed form becomes the stored shape: blank price and description are null.
export const toLunchItemDraftValues = (values: LunchItemFormValues): LunchItemDraftValues => {
  const { name, kind, price, isSpecial, dietaryTags, description, imageMediaId } = values;
  const trimmedPrice = price.trim();
  const trimmedDescription = description.trim();
  return {
    name: name.trim(),
    kind,
    price: trimmedPrice === "" ? null : Number(trimmedPrice),
    isSpecial,
    dietaryTags,
    description: trimmedDescription === "" ? null : trimmedDescription,
    imageMediaId,
  };
};

// One entry per item field; commitAll skips the ones that did not change, so a Save sends only what was edited.
export const getLunchItemFieldChanges = (options: GetLunchItemFieldChangesOptions): AutosaveFieldChange[] => {
  const { item, values, dayId, sortOrder } = options;
  const isMoved = dayId !== item.dayId;
  const fields: Array<Pick<AutosaveFieldChange, "field" | "value" | "effectiveValue">> = [
    { field: LunchItemField.Name, value: values.name, effectiveValue: item.name },
    { field: LunchItemField.Kind, value: values.kind, effectiveValue: item.kind },
    { field: LunchItemField.Price, value: values.price, effectiveValue: item.price },
    { field: LunchItemField.IsSpecial, value: values.isSpecial, effectiveValue: item.isSpecial },
    { field: LunchItemField.DietaryTags, value: values.dietaryTags, effectiveValue: item.dietaryTags },
    { field: LunchItemField.Description, value: values.description, effectiveValue: item.description },
    { field: LunchItemField.ImageMediaId, value: values.imageMediaId, effectiveValue: item.imageMediaId },
    { field: LunchItemField.DayId, value: dayId, effectiveValue: item.dayId },
    { field: LunchItemField.SortOrder, value: isMoved ? sortOrder : item.sortOrder, effectiveValue: item.sortOrder },
  ];

  return fields.map((entry) => ({ ...entry, tableName: LUNCH_ITEMS_TABLE, rowId: item.id }));
};

export const toLunchItemFormValues = (item: LunchItem, weekday: number): LunchItemFormValues => ({
  name: item.name,
  kind: item.kind,
  price: item.price === null ? "" : String(item.price),
  isSpecial: item.isSpecial,
  dietaryTags: item.dietaryTags,
  description: item.description ?? "",
  imageMediaId: item.imageMediaId,
  weekday,
});

export const getLunchWeekSummary = (columns: LunchDayColumn[]): LunchWeekSummary =>
  columns.reduce<LunchWeekSummary>(
    (summary, column) => {
      const hasMenu = column.items.length > 0 || column.day?.isNoLunch === true;
      return {
        menuDays: summary.menuDays + (hasMenu ? 1 : 0),
        unconfirmedDates: hasMenu ? summary.unconfirmedDates : [...summary.unconfirmedDates, column.date],
        itemCount: summary.itemCount + column.items.length,
      };
    },
    { menuDays: 0, unconfirmedDates: [], itemCount: 0 },
  );
