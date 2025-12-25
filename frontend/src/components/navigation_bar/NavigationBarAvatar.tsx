import {Avatar, Divider, listClasses, ListItemText} from '@mui/material';
import theme from "../../theme";
import Menu from '@mui/material/Menu';
import Button from "@mui/material/Button";
import {useNavigate} from "react-router";
import {useAuth} from "../../context/AuthContext";
import * as React from "react";
import {styled} from "@mui/material/styles";
import MuiMenuItem from "@mui/material/MenuItem";
import {paperClasses} from "@mui/material/Paper";
import {dividerClasses} from "@mui/material/Divider";
import ListItemIcon, {listItemIconClasses} from "@mui/material/ListItemIcon";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import {backendURL} from "../../utils/defaults";


const MenuItem = styled(MuiMenuItem)({
    margin: '2px 0',
});

export function NavigationBarAvatar({name}: {name: string}) {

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
                sizes="small"
                alt={name}
                src="/static/images/avatar/7.jpg"
                sx={{
                    width: 36,
                    height: 36,
                    backgroundColor: theme.palette.primary.main,
                }}
            />
        </Button>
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
        </>
    )
}