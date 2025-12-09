import { useState } from 'react';
import { useDelete, useRecordContext, useNotify, useRefresh } from 'react-admin';
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Typography } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';

export const DeleteWithConfirmationButton = () => {
  const [open, setOpen] = useState(false);
  const record = useRecordContext();
  const [deleteOne] = useDelete();
  const notify = useNotify();
  const refresh = useRefresh();

  const handleClickOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleDelete = () => {
    if (!record) return; 
    
    deleteOne(
      'users',
      { id: record.id },
      {
        onSuccess: () => {
          notify('Пользователь успешно удален', { type: 'success' });
          refresh();
        },
        onError: () => {
          notify('Ошибка при удалении пользователя', { type: 'error' });
        },
      }
    );
    handleClose();
  };

  if (!record) {
    return null;
  }

  return (
    <>
      <Button
        startIcon={<DeleteIcon />}
        onClick={handleClickOpen}
        color="error"
        size="small"
      >
        Удалить
      </Button>

      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Подтверждение удаления</DialogTitle>
        <DialogContent>
          <Typography>
            Вы уверены, что хотите удалить пользователя <strong>"{record.firstName} {record.lastName}"</strong>?
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Это действие нельзя отменить.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Отмена</Button>
          <Button onClick={handleDelete} color="error" variant="contained">
            Удалить
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};