import { CarouselDirection, END_TOLERANCE_PX } from "./useCarousel.constants";

// One card along, wrapping from either end to the other.
export const getScrollTarget = (track: HTMLElement, direction: CarouselDirection): number => {
  const first = track.firstElementChild as HTMLElement | null;
  const second = first?.nextElementSibling as HTMLElement | null;
  const step = first && second ? second.offsetLeft - first.offsetLeft : track.clientWidth;
  const end = track.scrollWidth - track.clientWidth;
  if (direction === CarouselDirection.Next) {
    return track.scrollLeft >= end - END_TOLERANCE_PX ? 0 : track.scrollLeft + step;
  }
  return track.scrollLeft <= END_TOLERANCE_PX ? end : track.scrollLeft - step;
};
