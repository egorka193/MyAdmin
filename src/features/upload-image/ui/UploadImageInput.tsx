import { Avatar } from "@mui/material";
import { useState } from "react";
import { FileInput, useInput } from "react-admin";
import { ImageCropModal } from "../crop-image/ui/ImageCropModal";

type UploadDocumentProps = {
  source: string;
  label: string;
};

const VITE_CDN_URL = import.meta.env.VITE_CDN_URL;

export const UploadImageInput = ({ source, label }: UploadDocumentProps) => {
  const {
    field: { onChange, value },
  } = useInput({ source });
  const [open, setOpen] = useState(false);

  const handleUpload = () => {
    setOpen(true);
  };

  const avatarUrl =
    value instanceof File ? URL.createObjectURL(value) : VITE_CDN_URL + value;
  return (
    <>
      <FileInput
        source={source}
        label={label}
        multiple={false}
        options={{ onDrop: handleUpload }}
        accept={{
          "image/png": [".png"],
          "image/jpeg": [".jpg", ".jpeg"],
        }}
      >
        <Avatar src={avatarUrl} sx={{ width: 100, height: 100 }} />
      </FileInput>
      <ImageCropModal
        open={open}
        imageSrc={value.src}
        onChange={(value) => onChange(value)}
        setOpen={setOpen}
      />
    </>
  );
};
