import { Box, CircularProgress } from '@mui/material';

interface LoadingOverlayProps {
  showSidebar?: boolean;
}

export default function LoadingOverlay({ showSidebar = false }: LoadingOverlayProps) {
  return (
    <Box
      sx={{
        position: 'fixed',
        top: 0,
        left: showSidebar ? 260 : 0,
        width: showSidebar ? 'calc(100vw - 260px)' : '100vw',
        height: '100vh',
        bgcolor: 'rgba(255, 255, 255, 1)',
        zIndex: 1200,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <CircularProgress />
    </Box>
  );
}