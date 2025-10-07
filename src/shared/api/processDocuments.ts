/* eslint-disable @typescript-eslint/no-explicit-any */
// shared/api/processDocuments.ts
import { uploadFile } from './s3Upload';

export const processDocuments = async (params: any) => {
  if (params.data.documents && Array.isArray(params.data.documents)) {
    console.log('📄 Processing documents:', params.data.documents);
    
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
    
    // Объединяем старые и новые URL
    params.data.documents = [...existingUrls, ...uploadedUrls];
    
    console.log('✅ Processed documents:', params.data.documents);
  }
  
  return params;
};