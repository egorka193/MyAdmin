import {
  SimpleForm,
  TextInput,
  required,
  SelectArrayInput,
  useGetList,
} from 'react-admin';
import { Box, Typography } from '@mui/material';

interface RoleFormProps {
  onSuccess?: () => void;
}

const PermissionsSection = () => {
  const { data: permissions, isLoading } = useGetList('permissions', {
    pagination: { page: 1, perPage: 1000 },
    sort: { field: 'module', order: 'ASC' },
  });

  if (isLoading) return <div>Загрузка прав...</div>;

  const permissionChoices = permissions?.map(permission => ({
    id: permission.id,
    name: `${permission.module} - ${permission.name}`,
  })) || [];

  return (
    <Box sx={{ mb: 3 }}>
      <Typography variant="h6" gutterBottom>
        Права доступа
      </Typography>
      <SelectArrayInput
        source="permissionIds"
        choices={permissionChoices}
        optionText="name"
        optionValue="id"
        label="Выберите права"
        fullWidth
      />
    </Box>
  );
};

export const RoleForm = (props: RoleFormProps) => {
  return (
    <SimpleForm {...props}>
      <TextInput
        source="name"
        label="Название роли"
        validate={[required()]}
        fullWidth
      />
      <TextInput
        source="description"
        label="Описание"
        multiline
        rows={3}
        fullWidth
      />
      <PermissionsSection />
    </SimpleForm>
  );
};