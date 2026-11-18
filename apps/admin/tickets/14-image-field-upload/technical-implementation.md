# Ticket 14 — Technical implementation

## Processing (`ImageProcessing.utils.ts`, pure where possible)
```ts
export const getTargetSize = (width: number, height: number): { width: number; height: number } => { /* longest side 2000, or 1200 for portrait */ };
export const processImage = async (file: File, signal: AbortSignal): Promise<ProcessedImage> => {
  const bitmap = await createImageBitmap(file).catch(() => { throw new ImageDecodeError(file.type); });
  const full = await encodeWebp(bitmap, getTargetSize(bitmap.width, bitmap.height), 0.82);
  const medium = await encodeWebp(bitmap, scaleToWidth(bitmap, 1200), 0.82);
  return { full, medium, width: full.width, height: full.height };
};
```
`encodeWebp` uses `OffscreenCanvas`/canvas `toBlob("image/webp")`, falling back to `image/jpeg`. Canvas re-encoding drops EXIF/GPS. Test with fixtures that carry EXIF GPS and assert the output has none (parse bytes for the `Exif` marker).

## Upload
Paths from `buildMediaPath` (domain): `{school}/{yyyy}/{uuid}-{slug}.webp` and `…-1200.webp`. Upload with `supabase.storage.from("images").upload(path, blob, { contentType, upsert: false, cacheControl: "31536000" })` and progress via XHR/`fetch` upload stream wrapper; `AbortController` for Cancel. Insert the `media` row with `createMedia({ path, mimeType, sizeBytes, width, height, altText, isDecorative })` (service throws on error).

## States and copy (design §8.7)
Component state machine in `useImageUpload` (`Empty | Processing | AwaitingAlt | Filled | Error`), errors mapped to the catalogue: wrong type, HEIC unsupported, "small photo" warning (< 800 px wide), upload failed + Retry, storage full.

## Focus point
`FocusPointDialog` shows the full image; click/tap sets `focalPoint` as percentages (`"40% 30%"`, validated by the media constraint); live previews at the crops in use (`CROPS_BY_FIELD` constant per usage: hero 16:9, mosaic 1:1, portrait 4:5). "Done" records the change on `media.focal_point` (confirm mode).

## Props
```ts
interface ImageFieldProps { name: string; label: string; aspectRatio: AspectRatio; mediaId: string | null;
  onChange: ChangeEventHandler<{ name: string; value: string | null }>;   // value = media id; wired by useAutosaveField(confirm)
  allowDecorative?: boolean; error?: string; isReadonly?: boolean }
```

## Tests
- `getTargetSize` table (landscape, portrait, small, huge, exact boundary)
- Output has no EXIF/GPS (fixture with GPS tags)
- WebP unsupported → JPEG fallback
- HEIC fixture → catalogued message
- Alt text required before the media row insert; decorative toggle available only when `allowDecorative`
- Replace creates a new media row; Remove records null; old row untouched
- Cancel aborts the upload and leaves nothing referenced
- Storage-full blocks with the catalogued message
- Focus point stored and shown in review as "Changed focus point"
- axe: dropzone is a button with a name; progress announced
