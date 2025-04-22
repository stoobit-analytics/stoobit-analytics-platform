import {
  Dialog,
  DialogContent,
  Typography,
  Stack,
  Button,
  Box,
  CircularProgress
} from '@mui/material';

export default function DialogDeleteProject({
  open,
  onClose,
  deleting,
  error,
  handleSubmit,
}: {
  open: boolean;
  onClose: () => void;
  deleting: boolean;
  error: boolean;
  handleSubmit: () => void;
}) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      slotProps={{
        paper: {
          sx: {
            borderRadius: 3,
            padding: 1,
            paddingTop: 0,
            width: 500,
            maxWidth: '90vw',
            textAlign: 'center',
            boxShadow: 0,
          },
        },
      }}
    >
      <form onSubmit={(e) => {
        e.preventDefault();
        handleSubmit();
      }}>
        <Stack
          sx={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-start',
            padding: (theme) => theme.spacing(4),
            paddingTop: (theme) => theme.spacing(3),
            gap: (theme) => theme.spacing(3),
          }}
        >
          <Typography
            align="center"
            variant="h6"
            component="h1"
            fontWeight={600}
            sx={{ margin: 0 }}
          >
            Permanently Delete Project
          </Typography>

          <DialogContent sx={{ p: 0 }}>
            <Typography variant="body2" color="text.secondary">
              Do you really want to delete this project? It cannot be restored.
            </Typography>
            {error && (
              <Typography variant="body2" color="error" mt={1}>
                Failed to delete account. Please try again.
              </Typography>
            )}
          </DialogContent>

          <Stack direction="row" alignItems="center" paddingTop="10px" height="45px">
            <Button
              variant="outlined"
              disableElevation
              disabled={deleting}
              onClick={onClose}
              sx={{ height: 45, borderRadius: 2.4 }}
            >
              Cancel
            </Button>

            <Box flexGrow={1} />

            {deleting ? (
              <Box sx={{ width: 130, display: 'flex', justifyContent: 'center' }}>
                <CircularProgress size={24} />
              </Box>
            ) : (
              <Button
                type="submit"
                variant="contained"
                color="error"
                disableElevation
                sx={{
                  height: 45,
                  width: 130,
                  borderRadius: 2.4,
                }}
              >
                Delete
              </Button>
            )}
          </Stack>
        </Stack>
      </form>
    </Dialog>
  );
}