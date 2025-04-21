import * as React from 'react';
import MuiAvatar from '@mui/material/Avatar';
import MuiListItemAvatar from '@mui/material/ListItemAvatar';
import MenuItem from '@mui/material/MenuItem';
import ListItemText from '@mui/material/ListItemText';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListSubheader from '@mui/material/ListSubheader';
import Select, { SelectChangeEvent, selectClasses } from '@mui/material/Select';
import Divider from '@mui/material/Divider';
import { styled } from '@mui/material/styles';
import DevicesRoundedIcon from '@mui/icons-material/DevicesRounded';
import SmartphoneRoundedIcon from '@mui/icons-material/SmartphoneRounded';
import { HomeRounded } from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router';
import { useRef } from 'react';

const Avatar = styled(MuiAvatar)(({ theme }) => ({
  width: 28,
  height: 28,
  backgroundColor: theme.palette.background.paper,
  color: theme.palette.text.secondary,
  border: `1px solid ${theme.palette.divider}`,
}));

const ListItemAvatar = styled(MuiListItemAvatar)({
  minWidth: 0,
  marginRight: 12,
});

export default function SelectContent() {
  let navigate = useNavigate();

  const { projectid } = useParams();
  const [porjectid, setProjectID] = React.useState(projectid);

  const handleChange = (event: SelectChangeEvent) => {
    setProjectID(event.target.value);
    if (event.target.value === 'projects') {
      navigate('/projects');
    } else {
      navigate(`/projects/${event.target.value}`);
    }
  };

  return (
    <Select
      labelId="project-select"
      id="project-select"
      value={porjectid}
      onChange={handleChange}
      displayEmpty
      inputProps={{ 'aria-label': 'Select Project' }}
      fullWidth
      MenuProps={{
        PaperProps: {
          elevation: 4,
          sx: {
            borderRadius: 2,
            mt: 0.5,
          },
        },
      }}
      sx={{
        maxHeight: 56,
        width: 260,
        borderRadius: 2.4,
        '&.MuiList-root': {
          p: '8px',
        },
        [`& .${selectClasses.select}`]: {
          display: 'flex',
          alignItems: 'center',
          gap: '2px',
          pl: 1,
        },
      }}
    >
      <ListSubheader sx={{ pt: 0 }}>Projects</ListSubheader>
      <MenuItem value="productivitypro">
        <ListItemAvatar>
          <Avatar alt="Productivity Pro">
            <DevicesRoundedIcon sx={{ fontSize: '1rem' }} />
          </Avatar>
        </ListItemAvatar>
        <ListItemText primary="Productivity Pro" secondary="iOS, macOS" />
      </MenuItem>
      <MenuItem value="vitalitypro">
        <ListItemAvatar>
          <Avatar alt="Vitality Pro">
            <SmartphoneRoundedIcon sx={{ fontSize: '1rem' }} />
          </Avatar>
        </ListItemAvatar>
        <ListItemText primary="Vitality Pro" secondary="iOS, Android" />
      </MenuItem>
      <Divider sx={{ mx: -1 }} />
      <MenuItem value="projects">
        <ListItemIcon>
          <HomeRounded />
        </ListItemIcon>
        <ListItemText primary="Projects" />
      </MenuItem>
    </Select>
  );
}
