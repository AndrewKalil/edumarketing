import { Button } from "antd";

import { AuthCard } from "~components";
import { ACCESS_COPY, AUTH_COPY } from "~services";

import { SchoolPickerItem } from "./SchoolPickerItem";
import { useSchoolPickerPage } from "./SchoolPickerPage.hooks";
import styles from "./SchoolPickerPage.module.scss";

export const SchoolPickerPage = () => {
  const { schoolAccesses, rememberedSchoolSlug, onSelectSchoolHandler, onSignOutHandler } =
    useSchoolPickerPage();

  return (
    <AuthCard subtitle={ACCESS_COPY.pickerTitle}>
      <div className={styles.list}>
        {schoolAccesses.map(({ school }) => (
          <SchoolPickerItem
            key={school.id}
            schoolSlug={school.slug}
            name={school.name}
            isInactive={!school.isActive}
            isRemembered={school.slug === rememberedSchoolSlug}
            onSelect={onSelectSchoolHandler}
          />
        ))}
      </div>
      <div className={styles.footer}>
        <Button type="link" onClick={onSignOutHandler}>
          {AUTH_COPY.signOut}
        </Button>
      </div>
    </AuthCard>
  );
};
