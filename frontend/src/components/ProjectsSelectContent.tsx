import MuiAvatar from '@mui/material/Avatar';
import MuiListItemAvatar from '@mui/material/ListItemAvatar';
import MenuItem from '@mui/material/MenuItem';
import ListItemText from '@mui/material/ListItemText';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListSubheader from '@mui/material/ListSubheader';
import Select, { SelectChangeEvent, selectClasses } from '@mui/material/Select';
import Divider from '@mui/material/Divider';
import { styled } from '@mui/material/styles';
import WidgetsRoundedIcon from '@mui/icons-material/WidgetsRounded';
import { HomeRounded } from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router';
import { useEffect, useState } from 'react';
import { Project } from '../models/Project';
import { backendURL } from '../utils/defaults';
import { authenticatedFetch } from '../utils/authentication';
import PlatformIcons from './PlatformIcons';
import { Typography } from '@mui/material';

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
  const [porjectid, setProjectID] = useState(projectid);

  const [projects, setProjects] = useState<Project[]>([])

  const fetchDashboards = async () => {
    try {
      const response = await authenticatedFetch(
        backendURL + `/projects`
      )
      const data: Project[] = await response.json()
      setProjects(data)

      console.log("Projects: ", data)
    } catch (error) {
      console.error('Error fetching projects:', error)
    }
  }

  useEffect(() => {
    fetchDashboards();
  }, []);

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
          sx: {
            borderRadius: 2,
            mt: 0.5,
            boxShadow: '0 2px 6px rgba(0, 0, 0, 0.1)',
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

      {projects && projects.map((project) => (
        <MenuItem key={project.id} value={project.id}>
          <ListItemAvatar>
            <Avatar alt={project.name}>
              <WidgetsRoundedIcon sx={{ fontSize: '1rem' }} />
            </Avatar>
          </ListItemAvatar>
          <ListItemText primary={project.name} secondary={project.platforms?.join(', ')} />
        </MenuItem>
      ))}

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
