import React from 'react';
import { Box, Typography } from '@mui/material';

const NoEventsPlaceholder: React.FC = () => {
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
        <Typography variant="h4">No events tracked yet.</Typography>
        <Typography color="textSecondary">
          Follow our documentation to start tracking your first events.
        </Typography>
      </Box>
    </Box>
  );
};

export default NoEventsPlaceholder;
