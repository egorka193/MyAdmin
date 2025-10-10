import { uploadFile } from "../../../shared/api/s3Upload";

export const processDocuments = async (params: any) => {
  const documents = params.data.documents;
  if (!documents || documents.length === 0) {
    params.data.documents = null;
    return;
  }
  params.data.documents = await Promise.all(
    documents.map(async (doc: any) => {
      if (doc.rawFile instanceof File) {
        return await uploadFile({
          file: doc.rawFile,
          bucketFolder: "documents",
        });
      }
      return doc.key;
    })
  );
};
