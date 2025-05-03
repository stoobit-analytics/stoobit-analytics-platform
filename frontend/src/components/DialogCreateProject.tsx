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
import { CloudUpload } from '@mui/icons-material';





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
  handleSubmit: (name: string, plattforms: string[]) => void;
}) {
  const platformsOptions = ["All","Android", "Web", "iOS"];

  const [name, setName] = useState("");
  const [platformNames, setPlatformNames] = useState<string[]>(platformsOptions);
  const [fileCount, setFileCount] = useState(0);

  const handleChange = (event: SelectChangeEvent<typeof platformNames>) => {
    const {
      target: { value },
    } = event;
    if (value[value.length - 1] === "All") {
      const withoutAll = platformsOptions;
      withoutAll.splice(0, 1);
      setPlatformNames(platformNames.length === withoutAll.length ? [] : withoutAll);
      return;
    }
    setPlatformNames(
      // On autofill we get a stringified value.
      typeof value === 'string' ? value.split(',') : value,
    );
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
        console.log(platformNames);
        handleSubmit(name, platformNames);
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
              Please select the platforms supported.
            </Typography>
            <FormControl sx={{ m: 1, width: 300 }}>
        <InputLabel id="demo-multiple-checkbox-label">Platforms</InputLabel>
        <Select
        disabled={creating}
          labelId="demo-multiple-checkbox-label"
          id="demo-multiple-checkbox"
          multiple
          value={platformNames}
          onChange={handleChange}
          input={<OutlinedInput label="Platforms" />}
          renderValue={(selected) => {
            if(selected.includes("All")) {
            selected.splice(selected.indexOf("All"), 1);
            }
            return selected.join(', ');
          }}
          MenuProps={MenuProps}
        >
          {platformsOptions.map((name) => (
            <MenuItem key={name} value={name}>
                <Checkbox checked={
                  (name != "All") && platformNames.includes(name) ||
                  (name == "All") && platformNames.length == platformsOptions.length-1
                }
                />

                {name == "iOS" && <AppleIcon sx={{paddingRight: "5px"}}/>}
                {name == "Android" && <AndroidIcon sx={{paddingRight: "5px"}}/>}
                {name == "Web" && <WebIcon sx={{paddingRight: "5px"}}/>}
              
              <ListItemText primary={name} />
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <Button
      component="label"
      role='undefined'
      variant='contained'
      tabIndex={-1}
      startIcon={<CloudUpload />}>
        Upload Image ({fileCount})
        <Input type='file' sx={{display: "none"}} onChange={(e) => setFileCount(e.target.files.length)}
        />
      </Button>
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