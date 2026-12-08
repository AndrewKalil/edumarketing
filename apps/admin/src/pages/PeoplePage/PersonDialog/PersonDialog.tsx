import { Button, Modal } from "antd";

import { isStudent } from "../PeoplePage.utils";
import { ConsentCard } from "./ConsentCard";
import { PERSON_DIALOG_COPY, PERSON_DIALOG_MAX_WIDTH } from "./PersonDialog.constants";
import { usePersonDialog } from "./PersonDialog.hooks";
import { PersonDialogHeader } from "./PersonDialogHeader";
import { PersonLeadsNote } from "./PersonLeadsNote";
import { PersonPhotoDetails } from "./PersonPhotoDetails";
import { StaffFields } from "./StaffFields";
import { StudentFields } from "./StudentFields";
import { WebsitePreview } from "./WebsitePreview";
import type { PersonDialogProps } from "./PersonDialog.types";

// One person, edited without leaving the roster. Every field autosaves into my draft, so the only button is Done.
export const PersonDialog = (props: PersonDialogProps) => {
  const { entry, people, divisions, divisionOptions, schoolYears, isNewPerson, onClose, onRestore } = props;
  const { personId, onAfterOpenChangeHandler, onArchiveHandler, onDeleteHandler } = usePersonDialog(props);

  return (
    <Modal
      open={entry !== null}
      destroyOnHidden
      width={PERSON_DIALOG_MAX_WIDTH}
      className="person-dialog"
      title={
        entry && (
          <PersonDialogHeader
            entry={entry}
            isNewPerson={isNewPerson}
            onArchive={onArchiveHandler}
            onRestore={onRestore}
            onDelete={onDeleteHandler}
          />
        )
      }
      afterOpenChange={onAfterOpenChangeHandler}
      onCancel={onClose}
      footer={
        <Button type="primary" onClick={onClose}>
          {PERSON_DIALOG_COPY.done}
        </Button>
      }
    >
      {entry && (
        <div key={personId} className="grid grid-cols-1 gap-5 md:grid-cols-[minmax(0,1fr)_16rem]">
          <div className="order-2 flex min-w-0 flex-col gap-5 md:order-1">
            {isStudent(entry.person) ? (
              <StudentFields person={entry.person} schoolYears={schoolYears} divisionOptions={divisionOptions} />
            ) : (
              <StaffFields person={entry.person} people={people} divisionOptions={divisionOptions} />
            )}
            <PersonLeadsNote personId={entry.person.id} divisions={divisions} />
            {isStudent(entry.person) && <ConsentCard entry={entry} isNewPerson={isNewPerson} />}
          </div>
          <div className="order-1 flex flex-col gap-5 md:order-2">
            <WebsitePreview person={entry.person} />
            <PersonPhotoDetails person={entry.person} />
          </div>
        </div>
      )}
    </Modal>
  );
};
