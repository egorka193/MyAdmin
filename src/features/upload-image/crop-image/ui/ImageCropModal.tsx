import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from "@mui/material";
import { useState } from "react";
import { type Crop, ReactCrop } from "react-image-crop";

import { getCroppedImg } from "../lib/getCroppedImage";

type ImageCropModalProps = {
  open: boolean;
  imageSrc: string;
  onChange: (newFile: File | null) => void;
  setOpen: (open: boolean) => void;
};

export const ImageCropModal = ({
  open,
  imageSrc,
  onChange,
  setOpen,
}: ImageCropModalProps) => {
  const [crop, setCrop] = useState<Crop>();
  const [image, setImage] = useState<HTMLImageElement | null>(null);

  const handleClose = () => {
    setOpen(false);
    setImage(null);
    setCrop(undefined);
    onChange(null);
  };

  const handleCrop = async () => {
    const file = await getCroppedImg(image, crop);
    if (!file) return;
    onChange(file);
    setOpen(false);
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>Обрезать изображение</DialogTitle>
      <DialogContent>
        <ReactCrop crop={crop} onChange={setCrop} aspect={1}>
          <img
            src={imageSrc}
            onLoad={(e) => setImage(e.currentTarget)}
            alt="To crop"
          />
        </ReactCrop>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>Отмена</Button>
        <Button onClick={handleCrop}>Обрезать</Button>
      </DialogActions>
    </Dialog>
  );
};
