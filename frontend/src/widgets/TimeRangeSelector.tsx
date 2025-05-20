import { alpha, Box, Button, Stack, ToggleButton, ToggleButtonGroup, Typography } from '@mui/material';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import theme from '../theme';
import { useState } from 'react';

type WidgetContainerProps = {
  onChange: (start: string, end: string) => void;
};

export const TimeRangeSelector: React.FC<WidgetContainerProps> = ({ onChange }) => {
  const ranges = ['Today', 'Yesterday', '7D', '30D', '3M', '6M', '12M'];

  const [range, setRange] = useState<string | null>('7D');
  const handleChange = (newRange: string | null) => {
    if (newRange !== null) {
      setRange(newRange)
      onChange(newRange, "now")
    }
  };

  return (
    <Stack direction="row" spacing={2}>
      <Box flexGrow={1} />
      <ToggleButtonGroup
        value={range}
        exclusive
        onChange={(_, range) => { handleChange(range) }}
        aria-label="Time Range"
      >
        {ranges.map((label) => (
          <ToggleButton
            value={label}
            aria-label={label}
            sx={{
              textTransform: 'none',
              borderRadius: 2.4,
              color: '#aaa',
              '&.Mui-selected': {
                color: theme.palette.primary.main,
                backgroundColor: 'white',
                borderColor: alpha(theme.palette.primary.main, 0.5),
                '&:hover': {
                  backgroundColor: 'white',
                },
              },
            }}

          >
            <Typography>{label}</Typography>
          </ToggleButton>
        ))}
      </ToggleButtonGroup>

      <Button
        variant="outlined"
        startIcon={<CalendarTodayIcon style={{
          color: theme.palette.primary.main
        }} />}
        sx={{
          borderRadius: 2.4,
          textTransform: 'none',
        }}
      >
        Custom
      </Button>
      <Box flexGrow={1} />
    </Stack>
  );
}