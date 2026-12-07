import { DocumentType } from "@edumarketing/domain";
import { Spin } from "antd";

import { BoardPage, DocumentSetupDialog, DocumentUploadDialog } from "~components";

import { LunchBoard } from "./LunchBoard";
import { LunchEmptyWeek } from "./LunchEmptyWeek";
import { LunchItemDrawer } from "./LunchItemDrawer";
import { LunchMenuActions } from "./LunchMenuActions";
import { LUNCH_PAGE_COPY } from "./LunchPage.constants";
import { useLunchPage } from "./LunchPage.hooks";
import { LunchWeekSummaryBar } from "./LunchWeekSummaryBar";
import { NextWeekBanner } from "./NextWeekBanner";
import { RepeatWeekModal } from "./RepeatWeekModal";
import { TermMenuStrip } from "./TermMenuStrip";
import { WeekDetails } from "./WeekDetails";

// The week board: five day columns of photo cards across the full width. Adding or editing an item opens a drawer
// whose Save button stores the item in my draft. Navigation, copy and repeat live in the topbar.
export const LunchPage = () => {
  const {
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
    isMobile,
    topBarActions,
    termMenu,
    isRepeatOpen,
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
  } = useLunchPage();

  if (isLoading) return <Spin aria-label={LUNCH_PAGE_COPY.loading} />;

  return (
    <BoardPage actions={topBarActions}>
      <div className="flex min-w-0 flex-col gap-6">
        {isCompact ? (
          <div className="flex justify-end">
            <LunchMenuActions
              isEmptyWeek={weekView === null}
              canCopyLast={canCopyLast}
              isWorking={isWorking}
              canUploadMenu={canUploadMenu}
              onCopyLast={onCopyLastWeekHandler}
              onCopyNext={onCopyNextWeekHandler}
              onRepeat={onRepeatOpenHandler}
              onUploadMenu={onUploadOpenHandler}
            />
          </div>
        ) : null}
        {isBannerShown ? <NextWeekBanner isWorking={isWorking} onCopy={onCopyNextWeekHandler} /> : null}
        {weekView ? null : (
          <LunchEmptyWeek canCopyLast={canCopyLast} isWorking={isWorking} onCopyLast={onCopyLastWeekHandler} />
        )}
        {weekView ? (
          <LunchWeekSummaryBar
            summary={weekSummary}
            week={weekView.week}
            isDetailsOpen={isDetailsOpen}
            onToggleDetails={onToggleDetailsHandler}
          />
        ) : null}
        {weekView && isDetailsOpen ? <WeekDetails week={weekView.week} /> : null}
        <TermMenuStrip menus={termMenu.termMenus} onOpen={termMenu.onOpenMenuHandler} />
        <LunchBoard
          columns={columns}
          isCompact={isCompact}
          selectedWeekday={selectedWeekday}
          onSelectWeekday={onSelectWeekdayHandler}
          selectedItemId={selectedItemId}
          onSelectItem={onSelectItemHandler}
          onDeleteItem={onDeleteItemHandler}
          onOpenCreate={onOpenCreateHandler}
          onToggleNoLunch={onToggleNoLunchHandler}
          onReorder={onReorderHandler}
        />
      </div>
      <LunchItemDrawer
        key={drawerSession}
        isOpen={isDrawerOpen}
        isMobile={isMobile}
        itemId={drawerItemId}
        initialValues={drawerInitialValues}
        dayOptions={dayOptions}
        onClose={onCloseDrawerHandler}
        onSave={onSaveItemHandler}
        onDelete={onDeleteItemHandler}
      />
      <DocumentUploadDialog
        isOpen={termMenu.isUploadOpen}
        defaultYearId={termMenu.currentYearId}
        presetType={DocumentType.LunchMenu}
        onClose={termMenu.onUploadCloseHandler}
        onDropped={termMenu.onDroppedHandler}
      />
      <DocumentSetupDialog uploads={termMenu.uploads} onRetryUpload={termMenu.onRetryUploadHandler} />
      <RepeatWeekModal
        isOpen={isRepeatOpen}
        isPending={isWorking}
        sourceMonday={monday}
        existingMondays={existingMondays}
        onConfirm={onRepeatConfirmHandler}
        onCancel={onRepeatCloseHandler}
      />
    </BoardPage>
  );
};
