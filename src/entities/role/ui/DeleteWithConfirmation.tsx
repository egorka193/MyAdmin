import { 
  useRecordContext, 
  useDelete, 
  useRedirect,
  useNotify 
} from 'react-admin';
import { 
  Button, 
  Dialog, 
  DialogActions, 
  DialogContent, 
  DialogContentText, 
  DialogTitle,
} from '@mui/material';
import { useState } from 'react';

interface Role {
  id: string;
  name: string;
  permissions?: Array<{ id: string; name: string }>;
}

export const DeleteWithConfirmation = () => {
  const record = useRecordContext<Role>();
  const [open, setOpen] = useState(false);
  const [deleteOne, { isLoading }] = useDelete();
  const redirect = useRedirect();
  const notify = useNotify();

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleDelete = () => {
    if (!record?.id) {
      notify('Не удалось найти роль для удаления', { type: 'error' });
      return;
    }

    deleteOne(
      'roles',
      { id: record.id },
      {
        onSuccess: () => {
          notify('Роль успешно удалена');
          redirect('/roles');
        },
        onError: (error: unknown) => {
          const errorMessage = error instanceof Error 
            ? error.message 
            : 'Произошла неизвестная ошибка';
          notify(`Ошибка при удалении: ${errorMessage}`, { type: 'error' });
        },
      }
    );
    handleClose();
  };

  if (!record) {
    return null;
  }

  const permissionsCount = record.permissions?.length || 0;

  return (
    <>
      <Button 
        color="error" 
        onClick={handleOpen}
        disabled={isLoading}
      >
        Удалить
      </Button>

      <Dialog
        open={open}
        onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          Подтверждение удаления
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            Вы уверены, что хотите удалить роль <strong>"{record.name}"</strong>?
            {permissionsCount > 0 && (
              <><br />Эта роль содержит {permissionsCount} прав доступа.</>
            )}
            <br /><br />
            <strong>Это действие нельзя отменить.</strong>
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} disabled={isLoading}>
            Отмена
          </Button>
          <Button 
            onClick={handleDelete} 
            color="error" 
            autoFocus
            disabled={isLoading}
          >
            {isLoading ? 'Удаление...' : 'Удалить'}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};