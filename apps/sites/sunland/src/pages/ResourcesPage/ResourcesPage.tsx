import { PageHead } from "~components";
import { RESOURCES_COPY } from "~constants/copy/resources";

import { BooksSection } from "./BooksSection";
import { FeesAndForms } from "./FeesAndForms";
import { LunchSection } from "./LunchSection";
import { useResourcesPage } from "./ResourcesPage.hooks";
import { UniformsSection } from "./UniformsSection";

export const ResourcesPage = () => {
  const { uniformGroups, uniformGuide, bookColumns, lunchWeek, lunchDocument, forms, paymentMethods } =
    useResourcesPage();

  return (
    <>
      <PageHead current={RESOURCES_COPY.title} lede={RESOURCES_COPY.lede} title={RESOURCES_COPY.title} />
      <UniformsSection groups={uniformGroups} guide={uniformGuide} />
      <BooksSection columns={bookColumns} />
      <LunchSection lunchWeek={lunchWeek} menuDocument={lunchDocument} />
      <FeesAndForms forms={forms} paymentMethods={paymentMethods} />
    </>
  );
};
