import { PageHead } from "~components";
import { RESOURCES_COPY } from "~constants/copy/resources";

import { BooksSection } from "./BooksSection";
import { DocumentSection } from "./DocumentSection";
import { FeesAndForms } from "./FeesAndForms";
import { LunchSection } from "./LunchSection";
import { useResourcesPage } from "./ResourcesPage.hooks";
import { UniformsSection } from "./UniformsSection";

export const ResourcesPage = () => {
  const { uniformGroups, uniformGuide, bookGrades, lunchWeek, lunchDocument, forms, documentSections, paymentMethods } =
    useResourcesPage();

  return (
    <>
      <PageHead current={RESOURCES_COPY.title} lede={RESOURCES_COPY.lede} title={RESOURCES_COPY.title} />
      <UniformsSection groups={uniformGroups} guide={uniformGuide} />
      <BooksSection grades={bookGrades} />
      <LunchSection lunchWeek={lunchWeek} menuDocument={lunchDocument} />
      <FeesAndForms forms={forms} paymentMethods={paymentMethods} />
      {documentSections.map((section) => (
        <DocumentSection key={section.id} section={section} />
      ))}
    </>
  );
};
