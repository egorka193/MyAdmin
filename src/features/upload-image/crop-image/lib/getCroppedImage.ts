export const getCroppedImg = async (
  image: HTMLImageElement | null,
  crop: { x: number; y: number; width: number; height: number } | undefined,
): Promise<File | null> => {
  if (!image || !crop || !crop.width || !crop.height) return null;

  const canvas = document.createElement("canvas");
  const scaleX = image.naturalWidth / image.width;
  const scaleY = image.naturalHeight / image.height;

  canvas.width = crop.width;
  canvas.height = crop.height;

  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.drawImage(
    image,
    crop.x * scaleX,
    crop.y * scaleY,
    crop.width * scaleX,
    crop.height * scaleY,
    0,
    0,
    crop.width,
    crop.height,
  );

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob((b) => resolve(b), "image/jpeg"),
  );

  if (!blob) return null;

  return new File([blob], "cropped.jpg", { type: "image/jpeg" });
};
