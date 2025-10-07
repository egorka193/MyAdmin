// shared/ui/ImageCropper/ImageInputWithCrop.tsx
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
  const { field } = useInput({ source }); // Исправлено: field вместо input
  
  const [showCropper, setShowCropper] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      
      // Проверяем что это изображение
      if (file.type.startsWith('image/')) {
        setSelectedFile(file);
        setShowCropper(true);
      } else {
        console.warn('Выбранный файл не является изображением');
      }
    }
  };

  const handleCropComplete = (croppedFile: File) => {
    // Создаем объект для React Admin
    const fileObject = {
      rawFile: croppedFile,
      src: URL.createObjectURL(croppedFile),
      title: croppedFile.name,
    };

    // Сохраняем в форму
    field.onChange(fileObject); // Исправлено: field.onChange
    
    setShowCropper(false);
    setSelectedFile(null);
    
    // Очищаем input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleCancelCrop = () => {
    setShowCropper(false);
    setSelectedFile(null);
    
    // Очищаем input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleRemoveImage = () => {
    field.onChange(null); // Исправлено: field.onChange
  };

  const triggerFileInput = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  return (
    <Box sx={{ mb: 2 }}>
      {/* Скрытый input для выбора файла */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileSelect}
        accept="image/*"
        style={{ display: 'none' }}
      />
      
      {/* Заголовок поля */}
      {label && (
        <Typography variant="body2" sx={{ mb: 1, fontWeight: 'bold' }}>
          {label}
        </Typography>
      )}
      
      {/* Кнопка для выбора файла */}
      {!field.value?.src && ( // Исправлено: field.value
        <Button 
          variant="outlined" 
          onClick={triggerFileInput}
          fullWidth
        >
          Выбрать изображение
        </Button>
      )}

      {/* Превью выбранного файла */}
      {field.value?.src && ( // Исправлено: field.value
        <Box sx={{ mt: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <img 
              src={field.value.src} // Исправлено: field.value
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
                {field.value.title} {/* Исправлено: field.value */}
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

      {/* Кроппер */}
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