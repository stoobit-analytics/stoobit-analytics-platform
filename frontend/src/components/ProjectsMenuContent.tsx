import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Stack from '@mui/material/Stack';
import SettingsRoundedIcon from '@mui/icons-material/SettingsRounded';
import FormatListBulletedIcon from '@mui/icons-material/FormatListBulleted';
import { Box, Button, Divider, Modal, Popover, Typography } from '@mui/material';

import { useNavigate, useParams } from "react-router";
import { AnalyticsOutlined, Add, FormatListBulleted } from '@mui/icons-material';
import { useState } from 'react';
import AddDashboardSheet from './ProjectAddDashboardPopover';

const mainListItems = [
    { text: 'Dashboard1', },
    { text: 'Dashboard2', },
    { text: 'Dashboard3', },
    { text: 'Dashboard4', },
    { text: 'Dashboard5', },
];

export default function MenuContent() {
    const { projectid, dashboardid } = useParams();
    const navigate = useNavigate();

    const [open, setOpen] = useState(false);
    const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

    const handleOpen = (event: React.MouseEvent<HTMLButtonElement>) => {
        setAnchorEl(event.currentTarget);
        setOpen(true);
    };

    const handleClose = () => {
        setAnchorEl(null);
        setOpen(false);
    };
    return (
        <Stack sx={{ flexGrow: 1, p: 1, justifyContent: 'space-between' }}>
            <List dense>
                <ListItem key={"settings"} disablePadding sx={{ display: 'block' }}>
                    <ListItemButton selected={false}
                        onClick={() => {
                            navigate(`/projects/${projectid}/settings`);
                        }}
                        sx={listItem}
                    >
                        <ListItemIcon>{<SettingsRoundedIcon />}</ListItemIcon>
                        <ListItemText primary={"Project Settings"} />
                    </ListItemButton>
                </ListItem>
                <ListItem key={"events"} disablePadding sx={{ display: 'block' }}>
                    <ListItemButton selected={false}
                        onClick={() => {
                            navigate(`/projects/${projectid}/events`);
                        }}
                        sx={listItem}
                    >
                        <ListItemIcon>{<FormatListBulletedIcon />}</ListItemIcon>
                        <ListItemText primary={"Events"} />
                    </ListItemButton>
                </ListItem>
                <ListItem key={"add dashboard"} disablePadding sx={{ display: 'block' }}>
                    <ListItemButton selected={false}
                        onClick={() => { setOpen(true); }}
                        sx={listItem}
                    >
                        <ListItemIcon>{<Add />}</ListItemIcon>
                        <ListItemText primary={"Add Dashboard"} />
                    </ListItemButton>
                </ListItem>
            </List>

            <AddDashboardSheet open={open} onClose={ () => setOpen(false)}/>

            <div style={{ paddingLeft: 12, paddingRight: 12 }}>
                <Divider />
            </div>

            <List dense>
                {mainListItems.map((item, index) => (
                    <ListItem key={index} disablePadding sx={{ display: 'block' }}>
                        <ListItemButton selected={item.text === dashboardid}
                            onClick={() => {
                                navigate(`/projects/${projectid}/${item.text}`);
                            }}
                            sx={listItem}
                        >
                            <ListItemIcon>{<AnalyticsOutlined />}</ListItemIcon>
                            <ListItemText primary={item.text} />
                        </ListItemButton>
                    </ListItem>
                ))}
            </List>
            <Box sx={{ flexGrow: 1, minHeight: 0 }} />
        </Stack>
    );
}

const listItem = {
    my: 0.5,
    borderRadius: 2,
    '&.Mui-selected': {
        borderRadius: 2,
    },
    '& .MuiListItemIcon-root': {
        minWidth: 32,
        mr: 1,
    },
};