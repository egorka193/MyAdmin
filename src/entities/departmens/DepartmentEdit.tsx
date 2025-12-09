import { 
  Edit, 
  SimpleForm, 
  TextInput, 
  required 
} from 'react-admin';

export const DepartmentEdit = () => (
  <Edit redirect="list">
    <SimpleForm>
      <TextInput 
        source="name" 
        label="Название" 
        validate={[required()]} 
        fullWidth 
      />
      <TextInput 
        source="description" 
        label="Описание" 
        multiline 
        fullWidth 
      />
    </SimpleForm>
  </Edit>
);