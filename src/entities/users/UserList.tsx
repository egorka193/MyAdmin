import {
  List,
  Datagrid,
  TextField,
  EmailField,
  EditButton,
  TextInput,
  SelectInput,
  DateField,
  ReferenceField,
  FunctionField,
} from "react-admin";
import { DeleteWithConfirmationButton } from "./DeleteWithConfirmationButton";
import { Avatar } from "@mui/material";

const userFilters = [
  <TextInput source="q" label="Поиск по имени" alwaysOn />,
  <SelectInput
    source="roleId"
    label="Роль"
    choices={[
      { id: "Фраер", name: "Фраер" },
      { id: "Президент", name: "Президент" },
      { id: "Сеньор-помидор", name: "Сеньор-помидор" },
    ]}
  />,
];

export const UserList = () => (
  <List filters={userFilters}>
    <Datagrid rowClick="show">
      <FunctionField
        label="Avatar"
        render={(record) => (
          <Avatar
            src={record.avatarUrl}
            alt={record.firstName}
            sx={{ width: 50, height: 50 }}
          />
        )}
      />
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
