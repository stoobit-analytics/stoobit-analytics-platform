import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from "@mui/material";

export default function DeleteAccountDialog({deleting, open, onClose, onSubmit}) {
    
const handleSubmit = () => {
onSubmit();
};
      return(
        <>
        <Dialog
        open={open}
        onClose={onClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        >

<DialogTitle id="alert-dialog-title">
          {"Deleting your Account"}
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            Möchtest du deinen Account wirklich löschen? Es wird nicht wiederhergestellt werden können.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>NEIN</Button>
          <Button onClick={handleSubmit} loading={deleting} autoFocus>JA</Button>
        </DialogActions>
        </Dialog>
        </>
      );
};