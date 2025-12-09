import { uploadFile } from "../../../shared/api/s3Upload";

export const processImages = async (params: any) => {
  const image = params.data.avatarKey;
  if (image instanceof File) {
    params.data.avatarKey = await uploadFile({
      file: image,
      bucketFolder: "images",
    });
  }
};
