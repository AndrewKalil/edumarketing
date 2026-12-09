import { Empty, Result } from "antd";

import { ListPage, PageLoader } from "~components";
import { useSetPageTitle } from "~hooks";
import { MessageFilter } from "~services";

import { useMessagesPage } from "./hooks";
import { MessagePanel } from "./MessagePanel";
import { MessagesFilters } from "./MessagesFilters";
import { MESSAGES_PAGE_COPY } from "./MessagesPage.constants";
import { MessagesTable } from "./MessagesTable";

// Contact-form messages. Unread first and bold; reply by email; mark handled. Not a draft: changes apply at once.
export const MessagesPage = () => {
  useSetPageTitle(MESSAGES_PAGE_COPY.title);
  const {
    schoolName,
    timezone,
    filter,
    messages,
    openMessageRow,
    isLoading,
    isError,
    mutations,
    setFilter,
    openMessage,
    closeMessage,
  } = useMessagesPage();
  const { markHandled, markUnhandled, isBusy } = mutations;

  if (isLoading) return <PageLoader label={MESSAGES_PAGE_COPY.loading} />;

  return (
    <ListPage variant="sheet" count={messages.length} filters={<MessagesFilters value={filter} onChange={setFilter} />}>
      {isError && <Result status="error" title={MESSAGES_PAGE_COPY.loadFailed} />}
      {messages.length > 0 && (
        <MessagesTable messages={messages} now={new Date()} timezone={timezone} onSelect={openMessage} />
      )}
      {!isError && messages.length === 0 && (
        <Empty
          description={
            filter === MessageFilter.All || filter === MessageFilter.Unhandled
              ? `${MESSAGES_PAGE_COPY.emptyTitle}. ${MESSAGES_PAGE_COPY.emptyBody}`
              : MESSAGES_PAGE_COPY.emptyFiltered
          }
        />
      )}
      <p className="mt-6 mb-0 text-sm text-[color:var(--color-muted)]">{MESSAGES_PAGE_COPY.retentionNote}</p>
      <MessagePanel
        message={openMessageRow}
        schoolName={schoolName}
        timezone={timezone}
        isBusy={isBusy}
        onClose={closeMessage}
        onMarkHandled={markHandled}
        onMarkUnhandled={markUnhandled}
      />
    </ListPage>
  );
};
