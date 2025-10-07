import { 
  Edit, 
  SimpleForm, 
  TextInput, 
  SelectInput,
  DateInput,
  FileInput,
  FileField,
  ImageField,
  required 
} from 'react-admin';
import { ImageInputWithCrop } from '../../shared/ui/ImageCropper/ImageInputWithCrop';

const roleChoices = [
  { id: '9b706fef-f2a3-498b-8b9d-3deb4018ffd3', name: 'Фраер' },
  { id: 'c70fa246-2df5-4a69-85b0-fe69d4f94f6e', name: 'Президент' },
  { id: '70fba758-785f-4b2d-ae25-1f5b1ee3f2d8', name: 'Сеньор-помидор' },
];

export const UserEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="id" disabled fullWidth />
      <TextInput source="firstName" label="Имя" validate={[required()]} fullWidth />
      <TextInput source="lastName" label="Фамилия" validate={[required()]} fullWidth />
      <TextInput source="email" label="Email" type="email" validate={[required()]} fullWidth />
      <DateInput source="dateOfBirth" label="Дата рождения" fullWidth />
      
      <SelectInput 
        source="roleId"
        label="Роль" 
        choices={roleChoices}
        validate={[required()]}
        fullWidth
      />

      <ImageField source="avatarUrl" label="Текущий аватар" />
      
      <ImageInputWithCrop source="avatar" label="Новый аватар" />
      
      <FileInput source="documents" label="Документы" multiple>
        <FileField source="src" title="title" />
      </FileInput>
      
      <TextInput source="additionalInformation" label="Доп. информация" multiline fullWidth />
    </SimpleForm>
  </Edit>
);