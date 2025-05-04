import React from 'react';
import { Box, Typography } from '@mui/material';

const NoProjectsPlaceholder: React.FC = () => {
  return (
    <Box
      sx={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        textAlign: 'center',
      }}
    >
      <Box textAlign="center">
        <Typography variant="h4">No projects created yet.</Typography>
        <Typography color="textSecondary">
          Click on the "+" button to create your first project.
        </Typography>
      </Box>
    </Box>
  );
};

export default NoProjectsPlaceholder;
