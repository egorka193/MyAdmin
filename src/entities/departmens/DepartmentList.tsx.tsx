import { 
  List, 
  Datagrid, 
  TextField, 
  EditButton, 
  TextInput,
} from 'react-admin';
import { DeleteWithConfirmationButton } from './DeleteWithConfirmationButton';

const departmentFilters = [
  <TextInput source="q" label="Поиск" alwaysOn />,
];

export const DepartmentList = () => (
  <List filters={departmentFilters}>
    <Datagrid rowClick={false}>
      <TextField source="id" />
      <TextField source="name" label="Название" />
      <TextField source="description" label="Описание" />
      <EditButton />
      <DeleteWithConfirmationButton />
    </Datagrid>
  </List>
);