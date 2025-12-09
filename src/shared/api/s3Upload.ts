import { getSignedUrl } from "./getSignedUrl";
import { putFilesToS3 } from "./putFilesToS3";

type uploadFileProps = {
  file: File;
  bucketFolder: string;
};
export const uploadFile = async ({ file, bucketFolder }: uploadFileProps) => {
  const extension = file.name.split(".").pop()!;
  const { signedUrl, key } = await getSignedUrl(extension, bucketFolder);
  await putFilesToS3(file, signedUrl);
  return key;
};
