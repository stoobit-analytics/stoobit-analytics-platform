import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Stack from '@mui/material/Stack';
import SettingsRoundedIcon from '@mui/icons-material/SettingsRounded';
import { Box, Divider } from '@mui/material';

import { useNavigate, useParams } from "react-router";
import { AnalyticsOutlined, Add } from '@mui/icons-material';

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

    const addDashboard = () => {

    }    

    return (
        <Stack sx={{ flexGrow: 1, p: 1, justifyContent: 'space-between' }}>
            <List dense>
                <ListItem key={"settings"} disablePadding sx={{ display: 'block' }}>
                    <ListItemButton selected={false}
                        onClick={() => {
                            navigate(`/settings/${projectid}`);
                        }}
                        sx={{
                            borderRadius: 2,
                            '&.Mui-selected': {
                                borderRadius: 2,
                            },
                            '& .MuiListItemIcon-root': {
                                minWidth: 32,
                                mr: 1,
                            },
                        }}
                    >
                        <ListItemIcon>{<SettingsRoundedIcon />}</ListItemIcon>
                        <ListItemText primary={"Project Settings"} />
                    </ListItemButton>
                </ListItem>
                <ListItem key={"add dashboard"} disablePadding sx={{ display: 'block' }}>
                    <ListItemButton selected={false}
                        onClick={() => {
                            addDashboard();
                        }}
                        sx={{
                            borderRadius: 2,
                            '&.Mui-selected': {
                                borderRadius: 2,
                            },
                            '& .MuiListItemIcon-root': {
                                minWidth: 32,
                                mr: 1,
                            },
                        }}
                    >
                        <ListItemIcon>{<Add />}</ListItemIcon>
                        <ListItemText primary={"Add Dashboard"} />
                    </ListItemButton>
                </ListItem>
            </List>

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
                            sx={{
                                my: 0.5,
                                borderRadius: 2,
                                '&.Mui-selected': {
                                    borderRadius: 2,
                                },
                                '& .MuiListItemIcon-root': {
                                    minWidth: 32,
                                    mr: 1,
                                },
                            }}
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
