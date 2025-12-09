// shared/ui/ImageCropper/ImageCropper.tsx
import { useState, useRef } from 'react';
import { Box, Button, Typography, Dialog, DialogContent, DialogActions } from '@mui/material';
import ReactCrop, { type Crop, type PixelCrop } from 'react-image-crop';
import 'react-image-crop/dist/ReactCrop.css';

interface ImageCropperProps {
  file: File;
  onCropComplete: (croppedFile: File) => void;
  onCancel: () => void;
}

export const ImageCropper = ({ file, onCropComplete, onCancel }: ImageCropperProps) => {
  const [crop, setCrop] = useState<Crop>({
    unit: '%',
    width: 90,
    height: 90,
    x: 5,
    y: 5,
  });
  const [completedCrop, setCompletedCrop] = useState<PixelCrop>();
  const imgRef = useRef<HTMLImageElement>(null);

  const generateCroppedFile = async (): Promise<File | null> => {
    if (!imgRef.current || !completedCrop) return null;
  
    try {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return null;
  
      const image = imgRef.current;
      const scaleX = image.naturalWidth / image.width;
      const scaleY = image.naturalHeight / image.height;
  
      canvas.width = completedCrop.width;
      canvas.height = completedCrop.height;
  
      ctx.drawImage(
        image,
        completedCrop.x * scaleX,
        completedCrop.y * scaleY,
        completedCrop.width * scaleX,
        completedCrop.height * scaleY,
        0,
        0,
        completedCrop.width,
        completedCrop.height
      );
  
      return new Promise<File | null>((resolve) => {
        canvas.toBlob((blob) => {
          if (!blob) {
            resolve(null);
            return;
          }
          
          const croppedFile = new File([blob], file.name, {
            type: 'image/jpeg',
            lastModified: Date.now(),
          });
          
          resolve(croppedFile);
        }, 'image/jpeg', 0.9);
      });
    } catch (error) {
      console.error('Error generating cropped file:', error);
      return null;
    }
  };

  const handleCropComplete = async () => {
    const croppedFile = await generateCroppedFile();
    if (croppedFile) {
      onCropComplete(croppedFile);
    }
  };

  return (
    <Dialog
      open={true}
      onClose={onCancel}
      maxWidth="lg"
      fullWidth
    >
      <DialogContent>
        <Typography variant="h6" gutterBottom>
          Обрежьте изображение
        </Typography>
        
        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <ReactCrop
            crop={crop}
            onChange={(_, percentCrop) => setCrop(percentCrop)}
            onComplete={(c) => setCompletedCrop(c)}
            aspect={1}
            minWidth={100}
            minHeight={100}
            keepSelection
          >
            <img
              ref={imgRef}
              src={URL.createObjectURL(file)}
              style={{ 
                maxWidth: '60vw', 
                maxHeight: '60vh',
                display: 'block'
              }}
              onLoad={() => {
                if (imgRef.current) {
                  const { width, height } = imgRef.current;
                  const size = Math.min(width, height) * 0.8;
                  setCrop({
                    unit: 'px',
                    width: size,
                    height: size,
                    x: (width - size) / 2,
                    y: (height - size) / 2,
                  });
                }
              }}
            />
          </ReactCrop>
        </Box>
      </DialogContent>
      
      <DialogActions>
        <Button onClick={onCancel}>
          Отмена
        </Button>
        <Button 
          onClick={handleCropComplete}
          variant="contained"
          disabled={!completedCrop}
        >
          Сохранить
        </Button>
      </DialogActions>
    </Dialog>
  );
};