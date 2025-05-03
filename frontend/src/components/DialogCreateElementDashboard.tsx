import {
  Dialog,
  DialogContent,
  Typography,
  Stack,
  Button,
  Box,
  CircularProgress,
  FormControl,
  InputLabel,
  MenuItem,
  Checkbox,
  ListItemText,
  OutlinedInput,
  Select,
  SelectChangeEvent,
  Input,
} from '@mui/material';
import SATextField from './TextField';
import { useState } from 'react';
import AppleIcon from "@mui/icons-material/Apple";
import AndroidIcon from "@mui/icons-material/Android";
import WebIcon from "@mui/icons-material/Web";
import BarChartIcon from '@mui/icons-material/BarChart';
import StackedLineChartIcon from '@mui/icons-material/StackedLineChart';
import PieChartIcon from '@mui/icons-material/PieChart';
import TableChartIcon from '@mui/icons-material/TableChart';
import { LineChart } from '@mui/x-charts';
import { PriceChange } from '@mui/icons-material';


const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250,
    },
  },
};

export default function DialogCreateProject({
  open,
  onClose,
  creating: creating,
  error,
  handleSubmit,
}: {
  open: boolean;
  onClose: () => void;
  creating: boolean;
  error: boolean;
  handleSubmit: (name: string, plattforms: string) => void;
}) {
  const chartOptions = ["BarChart", "LineChart", "PieChart", "Table"];
  const chartIcons = [<BarChartIcon sx={{marginRight: "5px"}} />, <StackedLineChartIcon sx={{marginRight: "5px"}}/>, <PieChartIcon sx={{marginRight: "5px"}}/>, <TableChartIcon sx={{marginRight: "5px"}}/>];

  const [name, setName] = useState("");
  const [chartName, setChartName] = useState<string>(chartOptions[0]);
  const [widget, setWidget] = useState({name: "",type: 0});

  const handleChange = (event: SelectChangeEvent) => {
    const {
      target: { value },
    } = event;
   setChartName(event.target.value);
  };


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
        handleSubmit(name, chartName);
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
            Create a new project
          </Typography>

          <DialogContent sx={{ p: 0 }}>
          {error && (
              <Typography variant="body2" color="error" mt={1}>
                An error occured
              </Typography>
            )}
            <Typography variant="body2" color="text.secondary">
              Please enter a name.
            </Typography>
            <SATextField inputRef={input => input && input.focus()} disabled={creating} onChange={(e) => setName(e.target.value)} sx={{paddingTop: "15px", alignContent: "center"}} value={name}/>
            <Typography variant="body2" color="text.secondary" sx={{paddingTop: "15px"}}>
              Please select a chart.
            </Typography>
            <FormControl sx={{ m: 1, width: 300 }}>
        <InputLabel id="selection-label">Chart</InputLabel>
        <Select
        disabled={creating}
          labelId="selection-label"
          id="selection-chart"
          value={chartName}
          onChange={handleChange}
          input={<OutlinedInput label="Chart" />}
          renderValue={(selected) => {
            return selected;
          }}
          MenuProps={MenuProps}
        >
          {chartOptions.map((name, index) => (
            <MenuItem key={name} value={name}>
                {chartIcons[index]}
              <ListItemText primary={name} />
            </MenuItem>
          ))}
        </Select>
      </FormControl>

          </DialogContent>

          <Stack direction="row" alignItems="center" paddingTop="10px" height="45px">
            <Button
              variant="outlined"
              disableElevation
              disabled={creating}
              onClick={onClose}
              sx={{ height: 45, borderRadius: 2.4 }}
            >
              Cancel
            </Button>

            <Box flexGrow={1} />

            {creating ? (
              <Box sx={{ width: 130, display: 'flex', justifyContent: 'center' }}>
                <CircularProgress size={24} />
              </Box>
            ) : (
              <Button
                type="submit"
                variant="contained"
                color="success"
                disableElevation
                sx={{
                  height: 45,
                  width: 130,
                  borderRadius: 2.4,
                }}
              >
                Create
              </Button>
            )}
          </Stack>
        </Stack>
      </form>
    </Dialog>
  );
}