import { FileInput, useRecordContext } from "react-admin";

type UploadDocumentProps = {
  source: string;
  label: string;
};

const SmartFileField = () => {
  const record = useRecordContext();

  if (!record) return null;

  const url = record.url || record.src;
  const title = record.title || record.key;

  return <a href={url}>{title}</a>;
};

export const UploadDocumentInput = ({ source, label }: UploadDocumentProps) => {
  return (
    <FileInput source={source} label={label} multiple>
      <SmartFileField />
    </FileInput>
  );
};
