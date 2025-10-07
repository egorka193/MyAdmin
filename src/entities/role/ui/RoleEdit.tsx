
import { Edit, useNotify, useRedirect } from 'react-admin';
import { RoleForm } from './RoleForm';
import { DeleteWithConfirmation } from './DeleteConfirmation';

export const RoleEdit = () => {
  const notify = useNotify();
  const redirect = useRedirect();

  const onSuccess = () => {
    notify('Роль успешно обновлена');
    redirect('list', 'roles');
  };

  return (
    <Edit title="Редактирование роли" actions={<DeleteWithConfirmation />}>
      <RoleForm onSuccess={onSuccess} />
    </Edit>
  );
};