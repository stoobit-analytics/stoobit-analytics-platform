import React from 'react';
import { Box, Stack, Typography } from '@mui/material';

const NoEventsPlaceholder: React.FC = () => {
  return (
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
                  <Typography variant="h4">No events tracked yet.</Typography>
                  <Typography color="textSecondary">
                      Follow our documentation to start tracking your first events.
                  </Typography>
              </Box>
          </Box>
      </Stack>
  );
};

export default NoEventsPlaceholder;
