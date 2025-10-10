import {
  Create,
  SimpleForm,
  TextInput,
  SelectInput,
  DateInput,
  required,
  useNotify,
} from "react-admin";

import { UploadImageInput } from "../../features/upload-image/ui/UploadImageInput";
import { UploadDocumentInput } from "../../features/upload-document/ui/UploadDocumentInput";
import "react-image-crop/dist/ReactCrop.css";

const roleChoices = [
  { id: "9b706fef-f2a3-498b-8b9d-3deb4018ffd3", name: "Фраер" },
  { id: "c70fa246-2df5-4a69-85b0-fe69d4f94f6e", name: "Президент" },
  { id: "70fba758-785f-4b2d-ae25-1f5b1ee3f2d8", name: "Сеньор-помидор" },
];

export const UserCreate = () => {
  const notify = useNotify();

  return (
    <Create
      transform={(data) => {
        return {
          ...data,
          avatarKey: data.avatarKey,
          documents: data.documents,
        };
      }}
      mutationOptions={{
        onError: (error) => {
          notify(error.message || "Произошла ошибка", { type: "error" });
        },
      }}
      redirect="list"
    >
      <SimpleForm>
        <TextInput
          source="firstName"
          label="Имя"
          validate={[required()]}
          fullWidth
        />
        <TextInput
          source="lastName"
          label="Фамилия"
          validate={[required()]}
          fullWidth
        />
        <TextInput
          source="email"
          label="Email"
          type="email"
          validate={[required()]}
          fullWidth
        />
        <DateInput source="dateOfBirth" label="Дата рождения" fullWidth />

        <SelectInput
          source="roleId"
          label="Роль"
          choices={roleChoices}
          validate={[required()]}
          fullWidth
        />

        <UploadImageInput source="avatarKey" label="Аватар" />
        <UploadDocumentInput source="documents" label="Документы" />

        <TextInput
          source="additionalInformation"
          label="Доп. информация"
          multiline
          fullWidth
        />
      </SimpleForm>
    </Create>
  );
};
