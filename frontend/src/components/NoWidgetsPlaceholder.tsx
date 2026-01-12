import React from 'react';
import { Box, Stack, Typography } from '@mui/material';
import { AddRounded } from '@mui/icons-material';
import {FloatingActionButton} from "./buttons/FloatingActionButton";

type NoWidgetsPlaceholderProps = {
  onClick: () => void;
};

const NoWidgetsPlaceholder: React.FC<NoWidgetsPlaceholderProps> = ({ onClick }) => {
  return <>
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
      <FloatingActionButton
          onClick={() => onClick() }
      >
          <AddRounded style={{ scale: 1.1, fontSize: 28 }} />
      </FloatingActionButton>
  </>;
};

export default NoWidgetsPlaceholder;
