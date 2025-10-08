type UploadFileProps = {
  file: File;
  bucketFolder: string;
};

const ALLOWED_EXTENSIONS_MAP: { [key: string]: string } = {
  'doc': 'doc',
  'docx': 'docx', 
  'xls': 'xls',
  'xlsx': 'xlsx',
  'ppt': 'ppt',
  'pptx': 'pptx',
  'csv': 'csv',
  'pdf': 'pdf',
  'txt': 'txt',
  'rtf': 'rtf',
  'xml': 'xml',
  'json': 'json',
  'htm': 'htm',
  'html': 'html',
  'md': 'md',
  'odf': 'odf',
  'ods': 'ods',
  'odp': 'odp',
  'djvu': 'djvu',
  
  'png': 'png',
  'jpg': 'jpg',
  'jpeg': 'jpeg',
  'jfif': 'jfif',
  'gif': 'gif',
  'svg': 'svg',
  'webp': 'webp',
  'bmp': 'bmp',
  'ico': 'ico',
  'tif': 'tif',
  'tiff': 'tiff',
  'apng': 'apng',
  'avif': 'avif',
  'cur': 'cur'
};

const getValidExtension = (fileName: string): string => {
  const extension = fileName.split('.').pop()?.toLowerCase() || '';
  
  if (ALLOWED_EXTENSIONS_MAP[extension]) {
    return ALLOWED_EXTENSIONS_MAP[extension];
  }
  
  const extensionMapping: { [key: string]: string } = {
    'jpe': 'jpg',
    'jif': 'jfif',
    'jfi': 'jfif',
  };
  
  if (extensionMapping[extension]) {
    return extensionMapping[extension];
  }
  
  const allowedExtensions = Object.values(ALLOWED_EXTENSIONS_MAP);
  throw new Error(
    `Расширение файла "${extension}" не поддерживается. ` +
    `Разрешены: ${allowedExtensions.join(', ')}`
  );
};

export const getSignedUrl = async (extension: string, bucketFolder = "images") => {
  try {
    const token = localStorage.getItem('admin_token');
    const API_URL = import.meta.env.VITE_API_URL;
    
    const response = await fetch(`${API_URL}/files/get-presigned-url`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        extension,
        bucketFolder,
      }),
    });
    
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to get signed URL: ${response.status} - ${errorText}`);
    }
    
    const data = await response.json();
    
    return {
      signedUrl: data.url,
      key: data.fileKey,
    };
  } catch (error) {
    console.error('getSignedUrl failed:', error);
    throw error;
  }
};

export const putFileToS3 = async (file: File, signedUrl: string) => {
  const response = await fetch(signedUrl, {
    method: "PUT",
    headers: {
      "Content-Type": file.type || "application/octet-stream",
    },
    body: file,
  });
  
  if (!response.ok) {
    throw new Error(`Failed to upload file to S3: ${response.status}`);
  }
  
  return signedUrl.split("?")[0];
};

export const uploadFile = async ({ file, bucketFolder }: UploadFileProps) => {
  try {
    console.log('📤 Uploading file:', {
      name: file.name,
      type: file.type,
      size: file.size,
      bucketFolder
    });
    
    const extension = getValidExtension(file.name);
    
    const { signedUrl, key } = await getSignedUrl(extension, bucketFolder);
    
    await putFileToS3(file, signedUrl);
    
    return key;
  } catch (error) {
    console.error('File upload failed:', error);
    throw error;
  }
};