// Legacy saved results may still contain a route image copied to every place.
export function coursePlaceImage(place, courseImage, singlePlace, failedImages = []) {
  const ownImage = place.image_source === "place" || (place.image_source !== "course" && place.image !== courseImage)
    ? place.image : null;
  return [ownImage, ...(singlePlace ? [place.image, courseImage] : [])]
    .find((url) => url && !failedImages.includes(url)) || null;
}
