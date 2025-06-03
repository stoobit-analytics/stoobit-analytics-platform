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
import { useNavigate } from 'react-router';
import { backendURL } from '../utils/defaults';
import MenuButton from '../components/ProjectsMenuButton';
import { Box } from '@mui/material';
import { DeleteRounded, EditRounded } from '@mui/icons-material';


const MenuItem = styled(MuiMenuItem)({
    margin: '2px 0',
});

type WidgetOptionsMenuProps = {
    onDeleteWidget: () => void;
};


export default function WidgetOptionsMenu({onDeleteWidget} : WidgetOptionsMenuProps) {
    let navigate = useNavigate();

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
        <Box
            height="100%"
            paddingRight={1}
            display="flex"
            alignItems="center"
        >
            <MenuButton
                aria-label="Open menu"
                onClick={handleClick}
                sx={{ borderColor: 'transparent' }}
                style={{ width: 35, height: 35 }}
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
                    <ListItemIcon style={{ paddingRight: 15 }}>
                        <EditRounded fontSize="small" />
                    </ListItemIcon>
                    <ListItemText>Edit</ListItemText>
                </MenuItem>
                <Divider />
                <MenuItem
                    onClick={onDeleteWidget}
                    sx={{
                        color: 'error.main',
                        [`& .${listItemIconClasses.root}`]: {
                            ml: 'auto',
                            minWidth: 0,
                        },
                        '&:hover': {
                            borderRadius: 1,
                        },
                    }}
                >
                    <ListItemIcon style={{ paddingRight: 15 }}>
                        <DeleteRounded
                            fontSize="small"
                            sx={{ color: 'error.main' }}
                        />
                    </ListItemIcon>
                    <ListItemText>Delete</ListItemText>
                </MenuItem>
            </Menu>
        </Box>
    );
}
