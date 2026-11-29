# 25. File uploads

Use **platform storage** (the account's file library) for files people must stream or open later. Use a chunked app-data fallback only for types or sizes the storage API refuses. This lesson comes from a live member portal that needed course videos, images, PDFs and audio, and already stored certificates in platform storage.

## Route 1: platform storage (preferred)

Typical limits (confirm the live limits in your platform add-on):

| Kind | Typical types | Typical limit |
|---|---|---|
| Documents and images | `pdf`, `png`, `jpg`, `jpeg`, `webp` | about 25 MB |
| Video | `mp4`, `mov` | about 100 MB |

The pipeline:

1. Ask the platform for an **upload URL** (and any required headers).
2. **PUT** the file to that URL, with a progress bar (XHR `upload.onprogress` reports progress more reliably than `fetch`).
3. **Create the file record** and keep the permanent public or signed CDN URL, and the file id, on your row.
4. File it in a folder if the platform has folders (one root for the feature, a subfolder per course or programme).
5. Handle `pending_approval`, `refused` and `needs_choice` like any other platform action (`05-data-layer.md`).

Visitors often cannot write to platform storage. Admin-only uploads are fine. If members must upload, confirm that their role is allowed, or have a staff job copy files across.

For long videos, prefer a YouTube, Vimeo or Loom link instead of a large upload.

## Route 2: chunked app-data fallback

Use this only when storage refuses the type (for example `mp3`, `m4a`, `wav`, `webm`, `gif`, `zip`) and the file is small enough.

- Cap the file (a practical cap is about 8 MB).
- Cut it into pieces small enough for an app-data row after base64 encoding (about 60 KB pieces is a safe default when rows are limited to around 100 KB).
- Store the pieces in a `public` collection, and keep the piece ids on the parent row.
- On the reader's device, join the pieces in order and play or download the file.
- Show progress, and clear size and type errors before the upload starts.

This is a workaround. Prefer platform storage, or a link, whenever you can.

## The upload dialog

- An accept filter for each type, so the picker does not offer the wrong files.
- A plain-words size and type note next to the control.
- Validate before upload: empty file, wrong extension, over the limit.
- A progress bar and a busy state; one click, one upload.
- On failure, keep the form filled and say what to do (compress, try another type, or paste a link).

Do not invent a file bucket of your own when the platform already has storage.

## See also

- CSV import and export: `14-imports-exports.md`
- Platform actions: `05-data-layer.md`
