/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  List,
  Datagrid,
  TextField,
  ArrayField,
  SingleFieldList,
  ChipField,
  EditButton,
  DeleteButton,
  useRecordContext,
  FunctionField,
} from 'react-admin';
import { Stack } from '@mui/material';
import { CreateButton } from 'react-admin';

const RoleActions = () => (
  <Stack direction="row" spacing={2}>
    <CreateButton label="Создать роль" />
  </Stack>
);

const PermissionsField = () => {
  const record = useRecordContext();
  return (
    <ArrayField source="permissions">
      <SingleFieldList>
        <FunctionField
          render={(permission: any) => (
            <ChipField
              source="name"
              record={permission}
              size="small"
              sx={{ maxWidth: 120 }}
            />
          )}
        />
      </SingleFieldList>
    </ArrayField>
  );
};

export const RoleList = () => (
  <List actions={<RoleActions />}>
    <Datagrid>
      <TextField source="name" label="Название" />
      <TextField source="description" label="Описание" />
      <PermissionsField />
      <FunctionField
        label="Кол-во прав"
        render={(record: any) => record.permissions?.length || 0}
      />
      <TextField source="createdAt" label="Создана" />
      <EditButton />
      <DeleteButton mutationMode="pessimistic" />
    </Datagrid>
  </List>
);