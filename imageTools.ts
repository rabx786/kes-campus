const MAX_BYTES = 15 * 1024 * 1024;
const INVALID_IMAGE_MESSAGE = 'Please choose a photo under 15MB';

export function validateImage(file: File): string | null {
  if (!file.type.toLowerCase().startsWith('image/') || file.size > MAX_BYTES) return INVALID_IMAGE_MESSAGE;
  return null;
}

export async function compressImage(file: File, maxDim = 1200, quality = 0.8): Promise<File> {
  const invalid = validateImage(file);
  if (invalid) throw new Error(invalid);

  let source: CanvasImageSource;
  let width = 0;
  let height = 0;
  let cleanup = () => {};
  let closeBitmap = () => {};

  try {
    if (typeof createImageBitmap === 'function') {
      const bitmap = await createImageBitmap(file);
      source = bitmap;
      width = bitmap.width;
      height = bitmap.height;
      closeBitmap = () => bitmap.close();
    } else {
      const objectUrl = URL.createObjectURL(file);
      const image = await new Promise<HTMLImageElement>((resolve, reject) => {
        const element = new Image();
        element.onload = () => resolve(element);
        element.onerror = () => reject(new Error('Photo could not be read.'));
        element.src = objectUrl;
      });
      source = image;
      width = image.naturalWidth;
      height = image.naturalHeight;
      cleanup = () => URL.revokeObjectURL(objectUrl);
    }

    const scale = Math.min(1, maxDim / Math.max(width, height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(width * scale));
    canvas.height = Math.max(1, Math.round(height * scale));
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Photo compression failed.');
    context.drawImage(source, 0, 0, canvas.width, canvas.height);

    const webp = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/webp', quality));
    const blob = webp ?? await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', quality));
    if (!blob) throw new Error('Photo compression failed.');

    const base = file.name.replace(/\.[^.]+$/, '') || 'photo';
    const extension = blob.type === 'image/webp' ? 'webp' : 'jpg';
    return new File([blob], `${base}.${extension}`, { type: blob.type });
  } finally {
    cleanup();
    closeBitmap();
  }
}
