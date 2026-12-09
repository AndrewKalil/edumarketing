import { EmptyNote, PageHead, Section } from "~components";
import { GALLERY_COPY } from "~constants/copy/gallery";

import { GalleryFilters } from "./GalleryFilters";
import { GalleryGrid } from "./GalleryGrid";
import { GalleryLightbox } from "./GalleryLightbox";
import { useGalleryPage } from "./GalleryPage.hooks";

export const GalleryPage = () => {
  const {
    categories,
    photos,
    activeCategoryId,
    hasAnyPhotos,
    openIndex,
    onSelectCategoryHandler,
    onOpenPhotoHandler,
    onCloseLightboxHandler,
    onStepLightboxHandler,
  } = useGalleryPage();

  return (
    <>
      <PageHead current={GALLERY_COPY.title} lede={GALLERY_COPY.lede} title={GALLERY_COPY.title} />
      <Section isAfterHead>
        {categories.length > 0 && (
          <GalleryFilters activeCategoryId={activeCategoryId} categories={categories} onSelect={onSelectCategoryHandler} />
        )}
        {photos.length > 0 ? (
          <GalleryGrid onOpen={onOpenPhotoHandler} photos={photos} />
        ) : (
          <EmptyNote
            text={hasAnyPhotos ? GALLERY_COPY.emptyFilterText : GALLERY_COPY.emptyText}
            title={hasAnyPhotos ? GALLERY_COPY.emptyFilterTitle : GALLERY_COPY.emptyTitle}
          />
        )}
      </Section>
      {openIndex !== null && photos[openIndex] && (
        <GalleryLightbox
          count={photos.length}
          index={openIndex}
          onClose={onCloseLightboxHandler}
          onStep={onStepLightboxHandler}
          photo={photos[openIndex]}
        />
      )}
    </>
  );
};
