import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Stack from '@mui/material/Stack';
import { Box, Divider } from '@mui/material';
import { useNavigate, useParams } from "react-router";
import { AddRounded, AutoFixNormal, BarChartRounded, FormatListBulletedRounded, SettingsRounded } from '@mui/icons-material';
import { useEffect, useRef, useState } from 'react';
import { authenticatedFetch } from '../utils/authentication';
import { backendURL } from '../utils/defaults';
import { Dashboard } from '../models/Dashboard';

export default function AddWidgetSettings() {
    const navigate = useNavigate();

    return (
        <Stack sx={{ flexGrow: 1, p: 1, justifyContent: 'space-between' }}>
            <List dense>
                <ListItem key={"events"} disablePadding sx={{ display: 'block' }}>
                    <ListItemButton selected={false}
                        onClick={() => {

                        }}
                        sx={listItem}
                    >
                        <ListItemIcon>{<FormatListBulletedRounded />}</ListItemIcon>
                        <ListItemText primary={"Events"} />
                    </ListItemButton>
                </ListItem>
                <ListItem key={"settings"} disablePadding sx={{ display: 'block' }}>
                    <ListItemButton selected={false}
                        onClick={() => {
                           
                        }}
                        sx={listItem}
                    >
                        <ListItemIcon>{<SettingsRounded />}</ListItemIcon>
                        <ListItemText primary={"Settings"} />
                    </ListItemButton>
                </ListItem>
            </List>

            <div style={{ paddingLeft: 12, paddingRight: 12 }}>
                <Divider />
            </div>

            <List dense>
                <ListItem key={"events"} disablePadding sx={{ display: 'block' }}>
                    <ListItemButton selected={false}
                        onClick={() => {

                        }}
                        sx={listItem}
                    >
                        <ListItemIcon>{<FormatListBulletedRounded />}</ListItemIcon>
                        <ListItemText primary={"Events"} />
                    </ListItemButton>
                </ListItem>
                <ListItem key={"settings"} disablePadding sx={{ display: 'block' }}>
                    <ListItemButton selected={false}
                        onClick={() => {

                        }}
                        sx={listItem}
                    >
                        <ListItemIcon>{<SettingsRounded />}</ListItemIcon>
                        <ListItemText primary={"Settings"} />
                    </ListItemButton>
                </ListItem>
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