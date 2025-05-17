import {
  Dialog,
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

const MenuProps = {
  PaperProps: {
    sx: {
      borderRadius: 2,
      mt: 0.5,
      boxShadow: '0 2px 6px rgba(0, 0, 0, 0.1)',
    },
  },
}

export default function DialogCreateProject({
  open,
  onClose,
  creating: creating,
  handleSubmit,
}: {
  open: boolean;
  onClose: () => void;
  creating: boolean;
  error: boolean;
  handleSubmit: (name: string, plattforms: string[], image: File) => void;
}) {
  const platformsOptions = ["Android", "iOS", "Web"];

  const [name, setName] = useState("");
  const [platformNames, setPlatformNames] = useState<string[]>(platformsOptions);
  const [file, setFile] = useState<File | null>(null);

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
      typeof value === 'string' ? value.split(',') : value,
    );
  };


  return (
    <Dialog
      open={open}
      onClose={onClose}
      sx={{
        '& .MuiPaper-root': {
          borderRadius: 3,
          padding: 1,
          paddingTop: 0,
          width: 530,
          maxWidth: '90vw',
          textAlign: 'center',
          boxShadow: 0,
        },
      }}
    >
      <form onSubmit={(e) => {
        e.preventDefault();
        console.log(platformNames);
        handleSubmit(name, platformNames, file!);
      }}>
        <Stack
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignSelf: 'center',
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
            sx={{ margin: 1 }}
          >
            Add Project
          </Typography>

          <SATextField
            id="title"
            label='Title'
            inputRef={input => input && input.focus()}
            disabled={creating}
            onChange={(e) => setName(e.target.value)}
            sx={{ alignContent: "center" }}
            value={name}
          />

          <Stack direction="row" sx={{ margin: 0, padding: 0 }} spacing={2}>
            <FormControl sx={{ width: "100%", m: 0 }}>
              <InputLabel id="demo-multiple-checkbox-label">Platforms</InputLabel>
              <Select
                disabled={creating}
                labelId="demo-multiple-checkbox-label"
                id="demo-multiple-checkbox"
                multiple
                value={platformNames}
                onChange={handleChange}
                input={<OutlinedInput label="Platforms" />}
                renderValue={(selected) => selected.join(', ')}
                sx={{
                  borderRadius: 2.4,
                  height: 52,
                }}
                MenuProps={MenuProps}
              >
                {platformsOptions
                  .filter(name => name !== "All") // Remove "All" from the options
                  .map((name) => (
                    <MenuItem key={name} value={name}>
                      <Checkbox
                        checked={platformNames.includes(name)}
                      />
                      {name === "Android" && <AndroidIcon sx={{ paddingRight: "5px" }} />}
                      {name === "iOS" && <AppleIcon sx={{ paddingRight: "5px" }} />}
                      {name === "Web" && <WebIcon sx={{ paddingRight: "5px" }} />}
                      <ListItemText primary={name} />
                    </MenuItem>
                  ))}
              </Select>
            </FormControl>

            <Button
              component="label"
              variant='outlined'
              sx={{
                width: 280,
                height: 52,
                borderRadius: 2.4,
                m: 0,
                textTransform: 'none',
              }}
            >
              {file === null ? "Select Image" : "Change Selection"}
              <Input
                type='file'
                inputProps={{accept: "image/*"}}
                sx={{ display: "none" }}
                onChange={(e) => {
                  const files = (e.target as HTMLInputElement).files;
                  if (files && files.length > 0) {
                    setFile(files[0]);
                  }
                }}
              />
            </Button>
          </Stack>

          <Stack direction="row" alignItems="center" paddingTop="30px" height="45px">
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
                disabled={name.length === 0 || platformNames.length === 0 || file === null}
                type="submit"
                variant="contained"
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