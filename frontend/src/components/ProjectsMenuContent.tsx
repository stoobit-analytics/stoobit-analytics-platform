import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Stack from '@mui/material/Stack';
import SettingsRoundedIcon from '@mui/icons-material/SettingsRounded';
import FormatListBulletedIcon from '@mui/icons-material/FormatListBulleted';
import { Box, Divider } from '@mui/material';
import { useNavigate, useParams } from "react-router";
import { AnalyticsOutlined, Add } from '@mui/icons-material';
import { useEffect, useRef, useState } from 'react';
import AddDashboardSheet from './ProjectAddDashboardPopover';
import { authenticatedFetch } from '../utils/authentication';
import { backendURL } from '../utils/defaults';
import { Dashboard } from '../models/Dashboard';

export default function MenuContent() {
    const navigate = useNavigate();
    const { projectid, dashboardid } = useParams();

    const [open, setOpen] = useState(false);
    const [dashboards, setDashboards] = useState<Dashboard[]>([])

    const itemRefs = useRef<Record<string, HTMLLIElement | null>>({});

    const fetchDashboards = async () => {
        try {
            const response = await authenticatedFetch(
                backendURL + `/getdashboards/${projectid}`
            )
            const data: Dashboard[] = await response.json()
            setDashboards(data)
        } catch (error) {
            console.error('Error fetching dashboards:', error)
        }
    }

    useEffect(() => {
        fetchDashboards();
    }, [projectid]);

    useEffect(() => {
        if (dashboardid) {
            const selectedRef = itemRefs.current[dashboardid];
            if (selectedRef) {
                selectedRef.scrollIntoView(
                    { behavior: 'smooth', block: 'center' }
                );
            }
        }
    }, [dashboards]);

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

            <AddDashboardSheet
                open={open}
                onClose={() => setOpen(false)}
                onSuccess={() => fetchDashboards() }
            />

            <div style={{ paddingLeft: 12, paddingRight: 12 }}>
                <Divider />
            </div>

            <List dense>
                {dashboards && dashboards.length > 0 && dashboards.map((item, index) => (
                    <ListItem
                        key={index}
                        disablePadding
                        ref={(el) => {
                            if (el) itemRefs.current[item.id] = el;
                        }}
                        sx={{ display: 'block' }}
                    >
                        <ListItemButton
                            selected={item.id === dashboardid}
                            onClick={() => navigate(`/projects/${projectid}/${item.id}`)}
                            sx={listItem}
                        >
                            <ListItemIcon>
                                <AnalyticsOutlined />
                            </ListItemIcon>
                            <ListItemText primary={item.name} />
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