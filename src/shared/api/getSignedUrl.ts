export const getSignedUrl = async (
  extension: string,
  bucketFolder = "images",
) => {
  const token = JSON.parse(localStorage.getItem("auth")!);
  const API_URL = import.meta.env.VITE_API_URL;
  const response = await fetch(`${API_URL}/files/get-presigned-url`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      extension,
      bucketFolder,
    }),
  });
  const data = await response.json();

  return {
    signedUrl: data.url,
    key: data.fileKey,
  };
};
