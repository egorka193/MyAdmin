// entities/role/ui/RoleCreate/RoleCreate.tsx
import { Create, useNotify, useRedirect } from 'react-admin';
import { RoleForm } from './RoleForm';

export const RoleCreate = () => {
  const notify = useNotify();
  const redirect = useRedirect();

  const onSuccess = () => {
    notify('Роль успешно создана');
    redirect('list', 'roles');
  };

  return (
    <Create title="Создание роли">
      <RoleForm onSuccess={onSuccess} />
    </Create>
  );
};