/* eslint-disable @typescript-eslint/no-explicit-any */

import { uploadFile } from './s3Upload';

export const processImages = async (params: any) => {
  if (params.data.avatar && params.data.avatar.rawFile instanceof File) {
    console.log('🖼️ Processing avatar file:', params.data.avatar.rawFile.name);
    
    const fileKey = await uploadFile({
      file: params.data.avatar.rawFile,
      bucketFolder: "images",
    });
    
    params.data.avatarKey = fileKey;
    
    delete params.data.avatar;
  }
  
  return params;
};