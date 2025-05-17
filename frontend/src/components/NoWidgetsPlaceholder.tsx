import React from 'react';
import { Box, Stack, Typography } from '@mui/material';
import { AddRounded } from '@mui/icons-material';

type NoWidgetsPlaceholderProps = {
  onClick: () => void;
};

const NoWidgetsPlaceholder: React.FC<NoWidgetsPlaceholderProps> = ({ onClick }) => {
  return <div>
    <Stack
      spacing={2}
      sx={{
        alignItems: 'center',
        mx: 3,
        pb: 5,
        mt: { xs: 8, md: 0 },
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          transform: 'translateY(-50%)',
          textAlign: 'center',
        }}
      >
        <Box textAlign="center">
          <Typography variant="h4">You haven’t created any widgets yet.</Typography>
          <Typography color="textSecondary">
            Tap on <strong>+</strong> to add a new widget.
          </Typography>
        </Box>
      </Box >
    </Stack >
    <Box
      sx={{
        p: 3,
        gap: 3,
        position: 'fixed',
        bottom: 32,
        right: 56,
        background: 'primary.main',
        borderRadius: '50%',
        width: 56,
        height: 56,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        bgcolor: 'white',
        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
        transition: 'transform 0.2s ease, background-color 0.2s ease',
        '&:hover': {
          transform: 'scale(1.1)',
          background: 'primary.dark',
        }
      }}
      onClick={() => onClick() }
    >
      <AddRounded style={{ scale: 1.1, fontSize: 28 }} />
    </Box>
  </div>;
};

export default NoWidgetsPlaceholder;
