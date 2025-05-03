import * as React from 'react';
import { styled } from '@mui/material/styles';
import Avatar from '@mui/material/Avatar';
import MuiDrawer, { drawerClasses } from '@mui/material/Drawer';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import SelectContent from './ProjectsSelectContent';
import MenuContent from './ProjectsMenuContent';
import OptionsMenu from './ProjectsOptionsMenu';
import theme from '../theme';
import { useEffect, useState } from 'react';
import { authenticatedFetch } from '../utils/authentication';
import { useNavigate } from 'react-router';
import { backendURL } from '../utils/defaults';

type UserFields = "name" | "email";

export default function Sidebar() {
    let navigate = useNavigate();
    const [user, setUser] = useState<Record<UserFields, string>>({
        name: "",
        email: "",
    });

    useEffect(() => {
        authenticatedFetch(backendURL + "/userdata")
            .then(response => {
                if (response.status === 401) {
                    throw new Error("unauthorized");
                }
                return response.json();
            })
            .then(data => {
                setUser({
                    name: data.name,
                    email: data.email,
                });
            })
            .catch(error => {
                if (error.message === "unauthorized") {
                    navigate("/signin");
                }
            });
    }, []);

    return (
        <Drawer
            variant="permanent"
            sx={{
                display: { xs: 'none', md: 'block' },
                [`& .${drawerClasses.paper}`]: {
                    backgroundColor: 'background.paper',
                },
            }}
        >
            <Box
                sx={{
                    display: 'flex',
                    mt: 'calc(var(--template-frame-height, 0px) + 4px)',
                    p: 1.5,
                }}
            >
                <SelectContent />
            </Box>
            <Divider />
            <Box
                sx={{
                    overflow: 'auto',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                }}
            >
                <MenuContent />
            </Box>
            <Stack
                direction="row"
                sx={{
                    p: 2,
                    gap: 1,
                    alignItems: 'center',
                    borderTop: '1px solid',
                    borderColor: 'divider',
                }}
            >
                <Avatar
                    onClick={() => navigate("/profile")}
                    sizes="small"
                    alt={user.name}
                    src="/static/images/avatar/7.jpg"
                    sx={{ width: 36, height: 36, backgroundColor: theme.palette.primary.main }}
                />
                <Box sx={{ mr: 'auto' }}>
                    <Typography variant="body2" sx={{ fontWeight: 500, lineHeight: '16px' }}>
                        {user.name}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                        {user.email}
                    </Typography>
                </Box>
                <OptionsMenu />
            </Stack>
        </Drawer>
    );
}

const drawerWidth = 260;
const Drawer = styled(MuiDrawer)({
    width: drawerWidth,
    flexShrink: 0,
    boxSizing: 'border-box',
    mt: 10,
    [`& .${drawerClasses.paper}`]: {
        width: drawerWidth,
        boxSizing: 'border-box',
    },
});