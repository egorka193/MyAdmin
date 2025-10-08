import {
  SimpleForm,
  TextInput,
  required,
  SelectArrayInput,
} from 'react-admin';
import { Box, Typography, Alert } from '@mui/material';

const MOCK_ROLES = [
  { id: 'Сдать назад', name: 'Сдать назад' },
  { id: 'Посмотреть в глаза', name: 'Посмотреть в глаза' },
  { id: 'Катить не по масти', name: 'Катить не по масти' },
  { id: 'Командовать', name: 'Командовать' },
  { id: 'Требовать устанавливать MAX', name: 'Требовать устанавливать MAX' },
  { id: 'GitPulloCommito', name: 'GitPulloCommito' },
  { id: 'MergeConflicto', name: 'MergeConflicto' },
  { id: 'role:delete', name: 'role:delete - Удаление ролей' },
  { id: 'role:write', name: 'role:write - Редактирование ролей' },
  { id: 'user:write', name: 'user:write - Редактирование пользователей' },
  { id: 'user:read', name: 'user:read - Просмотр пользователей' },
  { id: 'user:delete', name: 'user:delete - Удаление пользователей' },
  { id: 'department:read', name: 'department:read - Просмотр отделов' },
  { id: 'department:write', name: 'department:write - Редактирование отделов' },
  { id: 'department:delete', name: 'department:delete - Удаление отделов' },
];

const PermissionsSection = () => {
  return (
    <Box sx={{ mb: 3 }}>
      <Typography variant="h6" gutterBottom>
        Права доступа
      </Typography>
      
      <Alert severity="info" sx={{ mb: 2 }}>
        Используются демо-данные для тестирования
      </Alert>

      <SelectArrayInput
        source="rights"
        choices={MOCK_ROLES}
        optionText="name"
        optionValue="id"
        label="Выберите права"
        fullWidth
      />
    </Box>
  );
};

export const RoleForm = () => {
  return (
    <SimpleForm>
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