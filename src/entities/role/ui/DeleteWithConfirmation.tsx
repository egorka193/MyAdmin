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

export const DeleteWithConfirmation = () => {
  const record = useRecordContext();
  const [open, setOpen] = useState(false);
  const [deleteOne, { isLoading }] = useDelete();
  const redirect = useRedirect();
  const notify = useNotify();

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleDelete = () => {
    deleteOne(
      'roles',
      { id: record.id },
      {
        onSuccess: () => {
          notify('Роль успешно удалена');
          redirect('/roles');
        },
        onError: (error) => {
          notify(`Ошибка при удалении: ${error.message}`, { type: 'error' });
        },
      }
    );
    handleClose();
  };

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
            Вы уверены, что хотите удалить роль <strong>"{record?.name}"</strong>?
            {record?.permissions?.length > 0 && (
              <><br />Эта роль содержит {record.permissions.length} прав доступа.</>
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