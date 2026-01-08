import {
  Stack,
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
import { SADialog } from './SADialog';
import {SAButton} from "./buttons/SAButton";

const MenuProps = {
  PaperProps: {
    sx: {
      borderRadius: 2,
      mt: 0.5,
      boxShadow: '0 2px 6px rgba(0, 0, 0, 0.1)',
    },
  },
};

export default function DialogCreateProject({
                                              open,
                                              onClose,
                                              creating,
                                              handleSubmit,
                                            }: {
  open: boolean;
  onClose: () => void;
  creating: boolean;
  handleSubmit: (name: string, platforms: string[], image: File) => void;
}) {
  const platformsOptions = ["Android", "iOS", "Web"];

  const [name, setName] = useState("");
  const [platformNames, setPlatformNames] = useState<string[]>(platformsOptions);
  const [file, setFile] = useState<File | null>(null);

  const handleChange = (event: SelectChangeEvent<typeof platformNames>) => {
    const value = event.target.value;
    setPlatformNames(typeof value === 'string' ? value.split(',') : value);
  };

  return (
      <SADialog
          open={open}
          title="Add Project"
          onClose={onClose}
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit(name, platformNames, file!);
          }}
          actionLabel="Create"
          loading={creating}
          actionDisabled={
              name.length === 0 ||
              platformNames.length === 0 ||
              file === null
          }
          width={530}
      >
        <SATextField
            label="Title"
            autoFocus
            disabled={creating}
            value={name}
            onChange={(e) => setName(e.target.value)}
        />

        <Stack direction="row" spacing={2}>

          <FormControl fullWidth>
            <InputLabel>Platforms</InputLabel>
            <Select
                multiple
                disabled={creating}
                value={platformNames}
                onChange={handleChange}
                input={<OutlinedInput label="Platforms" />}
                renderValue={(selected) => selected.join(', ')}
                sx={{ borderRadius: 2.4, height: 52 }}
                MenuProps={MenuProps}
            >
              {platformsOptions.map((platform) => (
                  <MenuItem key={platform} value={platform}>
                    <Checkbox checked={platformNames.includes(platform)} />
                    {platform === "Android" && <AndroidIcon sx={{ pr: 0.5 }} />}
                    {platform === "iOS" && <AppleIcon sx={{ pr: 0.5 }} />}
                    {platform === "Web" && <WebIcon sx={{ pr: 0.5 }} />}
                    <ListItemText primary={platform} />
                  </MenuItem>
              ))}
            </Select>
          </FormControl>

          <SAButton
              component="label"
              variant="outlined"
              sx={{
                  width: 280,
                  height: 52,
              }}
          >
            {file ? "Change Selection" : "Select Image"}
            <Input
                type="file"
                inputProps={{ accept: "image/*" }}
                sx={{ display: "none" }}
                onChange={(e) => {
                  const files = (e.target as HTMLInputElement).files;
                  if (files?.length) setFile(files[0]);
                }}
            />
          </SAButton>
        </Stack>
      </SADialog>
  );
}
