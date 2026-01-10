import { Avatar, Divider, listClasses, ListItemText } from '@mui/material';
import Menu from '@mui/material/Menu';
import Button from "@mui/material/Button";
import { useNavigate } from "react-router";
import { useAuth } from "../../context/AuthContext";
import * as React from "react";
import { styled } from "@mui/material/styles";
import MuiMenuItem from "@mui/material/MenuItem";
import { paperClasses } from "@mui/material/Paper";
import { dividerClasses } from "@mui/material/Divider";
import ListItemIcon, { listItemIconClasses } from "@mui/material/ListItemIcon";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";

const MenuItem = styled(MuiMenuItem)({
    margin: '2px 0',
});

export function NavigationBarAvatar() {
    const navigate = useNavigate();
    const { user, logout } = useAuth(); // nutzt neuen Context
    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);

    if (!user) return null; // keine Anzeige, falls nicht eingeloggt

    const handleClick = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => setAnchorEl(null);

    const handleSettings = () => {
        navigate('/profile');
        handleClose();
    };

    const handleLogout = async () => {
        try {
            await logout(); // Context kümmert sich um State und ggf Backend
            navigate('/');
        } catch (err) {
            console.error("Logout failed", err);
        } finally {
            handleClose();
        }
    };

    return (
        <>
        <Button
            onClick={handleClick}
            sx={{
                minWidth: 0,
                padding: 0,
                borderRadius: '50%',
                backgroundColor: 'transparent',
            }}
        >
            <Avatar
                alt={user.name}
                sx={{
                    width: 36,
                    height: 36,
                    backgroundColor: "secondary.main",
                    color: "secondary.contrastText",
                }}
            >
                {user.name.charAt(0).toUpperCase()}
            </Avatar>
        </Button>

        <Menu
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            sx={{
                [`& .${listClasses.root}`]: { padding: '4px' },
                [`& .${paperClasses.root}`]: { padding: 0 },
                [`& .${dividerClasses.root}`]: { margin: '4px -4px' },
                '& .MuiPaper-root': {
                    boxShadow: '0 2px 6px rgba(0, 0, 0, 0.1)',
                    borderRadius: 2,
                    mt: 0.5,
                },
            }}
        >
            <MenuItem onClick={handleSettings} sx={{ '&:hover': { borderRadius: 1 } }}>
                Profile
            </MenuItem>
            <Divider />
            <MenuItem
                onClick={handleLogout}
                sx={{
                    [`& .${listItemIconClasses.root}`]: { ml: 'auto', minWidth: 0 },
                    '&:hover': { borderRadius: 1 },
                }}
            >
                <ListItemText>Sign Out</ListItemText>
                <ListItemIcon sx={{ pl: 3 }}>
                    <LogoutRoundedIcon fontSize="small" />
                </ListItemIcon>
            </MenuItem>
        </Menu>
        </>
    );
}