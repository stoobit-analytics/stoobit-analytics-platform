import { Box, Button, Stack, ToggleButton, ToggleButtonGroup, Typography } from '@mui/material';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import theme from '../../theme';
import { useEffect, useState } from 'react';
import AddWidgetCustomTimeRangeSheet from './AddWidgetCustomTimeRangeSheet';
import { Dayjs } from 'dayjs';
import { Widget } from '../../models/Widget';

type WidgetContainerProps = {
  onChange: (start: string, end: string) => void;
  widget: Widget | undefined
};

export const TimeRangeSelector: React.FC<WidgetContainerProps> = ({ onChange, widget }) => {
  const ranges = ['Today', 'Yesterday', '7D', '30D', '3M', '6M', '12M'];
  const [showRangeDialog, setShowRangeDialog] = useState(false);

  const [range, setRange] = useState<string | null>('7D');
  const handleChange = (newRange: string | null) => {
    if (newRange !== null) {
      setRange(newRange)
      onChange(newRange, "now")
    }
  };

  useEffect(() => {
    if (widget !== undefined) {
      setRange(widget.start_time);
    }
  }, [widget])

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
              color: "text.secondary",
              '&.Mui-selected': {
                backgroundColor: "background.paper",
                color: "primary.main",
                borderColor: "primary.main",
                '&:hover': {
                  backgroundColor: "background.paper",
                  color: "primary.light",
                  borderColor: "primary.light",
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
        onClick={() => setShowRangeDialog(true)}
      >
        Custom
      </Button>
      <AddWidgetCustomTimeRangeSheet onClose={() => setShowRangeDialog(false)} open={showRangeDialog} onSubmit={(from: Dayjs, to: Dayjs) => {
        setRange(null);
        from = from.startOf('day');
        to = to.endOf('day');        
        onChange(from.toISOString(), to.toISOString());
      }}/>
      <Box flexGrow={1} />
    </Stack>
  );
}

export function getStartTime(range: string): Date {
  const now = new Date();
  let start = new Date(now); // clone

  if (range === 'Today') {
    start.setHours(0, 0, 0, 0);
  } else if (range === 'Yesterday') {
    start.setDate(now.getDate() - 1);
    start.setHours(0, 0, 0, 0);
  } else if (range === '7D') {
    start.setDate(now.getDate() - 7);
    start.setHours(0, 0, 0, 0);
  } else if (range === '30D') {
    start.setDate(now.getDate() - 30);
  } else if (range === '3M') {
    start.setMonth(now.getMonth() - 3);
  } else if (range === '6M') {
    start.setMonth(now.getMonth() - 6);
  } else if (range === '12M') {
    start.setFullYear(now.getFullYear() - 1);
  }

  return start;
}