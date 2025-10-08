import { useState, useRef } from 'react';
import { Button, Box, Typography } from '@mui/material';
import { useInput } from 'react-admin';
import { ImageCropper } from './ImageCropper';

interface ImageInputWithCropProps {
  source: string;
  label?: string;
}

export const ImageInputWithCrop = (props: ImageInputWithCropProps) => {
  const { source, label } = props;
  const { field } = useInput({ source });
  
  const [showCropper, setShowCropper] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      
      if (file.type.startsWith('image/')) {
        setSelectedFile(file);
        setShowCropper(true);
      }
    }
  };

  const handleCropComplete = (croppedFile: File) => {
    const fileObject = {
      rawFile: croppedFile,
      src: URL.createObjectURL(croppedFile),
      title: croppedFile.name,
    };
    field.onChange(fileObject);
    
    setShowCropper(false);
    setSelectedFile(null);
    
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleCancelCrop = () => {
    setShowCropper(false);
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleRemoveImage = () => {
    field.onChange(null);
  };

  const triggerFileInput = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  return (
    <Box sx={{ mb: 2 }}>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileSelect}
        accept="image/*"
        style={{ display: 'none' }}
      />
      
      {label && (
        <Typography variant="body2" sx={{ mb: 1, fontWeight: 'bold' }}>
          {label}
        </Typography>
      )}
      
      {!field.value?.src && (
        <Button 
          variant="outlined" 
          onClick={triggerFileInput}
          fullWidth
        >
          Выбрать изображение
        </Button>
      )}

      {field.value?.src && (
        <Box sx={{ mt: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <img 
              src={field.value.src}
              alt="Preview" 
              style={{ 
                width: 100, 
                height: 100, 
                objectFit: 'cover',
                borderRadius: 4 
              }} 
            />
            <Box sx={{ flex: 1 }}>
              <Typography variant="body2">
                {field.value.title}
              </Typography>
              <Button 
                size="small" 
                onClick={triggerFileInput}
                sx={{ mt: 1, mr: 1 }}
              >
                Изменить
              </Button>
              <Button 
                size="small" 
                color="error" 
                onClick={handleRemoveImage}
                sx={{ mt: 1 }}
              >
                Удалить
              </Button>
            </Box>
          </Box>
        </Box>
      )}

      {showCropper && selectedFile && (
        <ImageCropper
          file={selectedFile}
          onCropComplete={handleCropComplete}
          onCancel={handleCancelCrop}
        />
      )}
    </Box>
  );
};