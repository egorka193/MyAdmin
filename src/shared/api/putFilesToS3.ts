export const putFilesToS3 = async (file: File, signedUrl: string) => {
  await fetch(signedUrl, {
    method: "PUT",
    headers: {
      "Content-Type": file.type || "application/octet-stream",
    },
    body: file,
  });
  return signedUrl.split("?")[0];
};
