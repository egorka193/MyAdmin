import { 
  List, 
  Datagrid, 
  TextField, 
  EmailField, 
  EditButton,
  TextInput,
  SelectInput,
  ImageField,
  DateField,
  ReferenceField
} from 'react-admin';
import { DeleteWithConfirmationButton } from './DeleteWithConfirmationButton';

const userFilters = [
  <TextInput source="q" label="Поиск по имени" alwaysOn />,
  <SelectInput 
    source="roleId" 
    label="Роль" 
    choices={[
      { id: 'Фраер', name: 'Фраер' },
      { id: 'Президент', name: 'Президент' },
      { id: 'Сеньор-помидор', name: 'Сеньор-помидор' },
    ]} 
  />
];

export const UserList = () => (
  <List filters={userFilters}>
    <Datagrid rowClick={false}>
      <ImageField source="avatarUrl" label="Аватар" />
      <TextField source="firstName" label="Имя" />
      <TextField source="lastName" label="Фамилия" />
      <ReferenceField source="roleId" reference="roles" label="Роль">
        <TextField source="name" />
      </ReferenceField>
      <EmailField source="email" label="Email" />
      <DateField source="createdAt" label="Создан" />
      <EditButton />
      <DeleteWithConfirmationButton />
    </Datagrid>
  </List>
);