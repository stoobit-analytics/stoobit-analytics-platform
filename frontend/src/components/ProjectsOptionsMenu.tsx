import * as React from 'react';
import { styled } from '@mui/material/styles';
import Divider, { dividerClasses } from '@mui/material/Divider';
import Menu from '@mui/material/Menu';
import MuiMenuItem from '@mui/material/MenuItem';
import { paperClasses } from '@mui/material/Paper';
import { listClasses } from '@mui/material/List';
import ListItemText from '@mui/material/ListItemText';
import ListItemIcon, { listItemIconClasses } from '@mui/material/ListItemIcon';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import MoreVertRoundedIcon from '@mui/icons-material/MoreVertRounded';
import MenuButton from './ProjectsMenuButton';
import { useNavigate } from 'react-router';
import { backendURL } from '../utils/defaults';
import {useAuth} from "../context/AuthContext";


const MenuItem = styled(MuiMenuItem)({
  margin: '2px 0',
});

export default function OptionsMenu() {
  let navigate = useNavigate();
  const { setName } = useAuth();

  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleSettings = () => {
    navigate('/profile');
    setAnchorEl(null);
  }

  const handleLogout = () => {
    fetch(backendURL + "/signout", {
      method: "POST",
      credentials: "include", 
    })
      .then(response => {
        if (response.ok) {
          setName("");
          navigate('/');
        } else {
          console.error("Logout failed");
        }
      })
      .catch(error => {
        console.error("Error during logout:", error);
      });

      setAnchorEl(null);
  };
  

  return (
    <React.Fragment>
      <MenuButton
        aria-label="Open menu"
        onClick={handleClick}
        sx={{ borderColor: 'transparent' }}
      >
        <MoreVertRoundedIcon />
      </MenuButton>
      <Menu
        anchorEl={anchorEl}
        id="menu"
        open={open}
        onClose={handleClose}
        onClick={handleClose}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
        sx={{
          [`& .${listClasses.root}`]: {
            padding: '4px',
          },
          [`& .${paperClasses.root}`]: {
            padding: 0,
          },
          [`& .${dividerClasses.root}`]: {
            margin: '4px -4px',
          },
          '& .MuiPaper-root': {
            boxShadow: '0 2px 6px rgba(0, 0, 0, 0.1)', 
            borderRadius: 2,
            mt: 0.5,
          },
        }}
      >
        <MenuItem
          onClick={handleSettings}
          sx={{
            '&:hover': {
              borderRadius: 1,
            },
          }}
        >Profile</MenuItem>
        <Divider />
        <MenuItem
          onClick={handleLogout}
          sx={{
            [`& .${listItemIconClasses.root}`]: {
              ml: 'auto',
              minWidth: 0,
            },
            '&:hover': {
              borderRadius: 1,
            },
          }}
        >
          <ListItemText>Sign Out</ListItemText>
          <ListItemIcon style={{ paddingLeft: 30 }}>
            <LogoutRoundedIcon fontSize="small" />
          </ListItemIcon>
        </MenuItem>
      </Menu>
    </React.Fragment>
  );
}
