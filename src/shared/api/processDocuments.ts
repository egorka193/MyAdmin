/* eslint-disable @typescript-eslint/no-explicit-any */
import { uploadFile } from './s3Upload';

export const processDocuments = async (params: any) => {
  if (params.data.documents && Array.isArray(params.data.documents)) {
    
    const uploadPromises = params.data.documents
      .filter((doc: any) => doc.rawFile instanceof File)
      .map(async (doc: any) => {
        const fileKey = await uploadFile({
          file: doc.rawFile,
          bucketFolder: "documents",
        });
        
        return `${import.meta.env.VITE_CDN_URL}${fileKey}`;
      });

    const uploadedUrls = await Promise.all(uploadPromises);
    
    const existingUrls = params.data.documents
      .filter((doc: any) => typeof doc === 'string' || doc.url)
      .map((doc: any) => typeof doc === 'string' ? doc : doc.url);
    
    params.data.documents = [...existingUrls, ...uploadedUrls];
  }
  
  return params;
};