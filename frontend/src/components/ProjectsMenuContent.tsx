import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Stack from '@mui/material/Stack';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import AnalyticsRoundedIcon from '@mui/icons-material/AnalyticsRounded';
import PeopleRoundedIcon from '@mui/icons-material/PeopleRounded';
import AssignmentRoundedIcon from '@mui/icons-material/AssignmentRounded';
import SettingsRoundedIcon from '@mui/icons-material/SettingsRounded';
import { Box, Divider } from '@mui/material';

import { useNavigate, useParams } from "react-router";

const mainListItems = [
    { text: 'Dashboard1', icon: <HomeRoundedIcon /> },
    { text: 'Dashboard2', icon: <AnalyticsRoundedIcon /> },
    { text: 'Dashboard3', icon: <PeopleRoundedIcon /> },
    { text: 'Dashboard4', icon: <AssignmentRoundedIcon /> },
    { text: 'Dashboard5', icon: <HomeRoundedIcon /> },
];

export default function MenuContent() {
    const { projectid, dashboardid } = useParams();
    const navigate = useNavigate();

    return (
        <Stack sx={{ flexGrow: 1, p: 1, justifyContent: 'space-between' }}>
            <List dense>
                <ListItem key={"settings"} disablePadding sx={{ display: 'block' }}>
                    <ListItemButton selected={false} onClick={() => {
                        navigate(`/settings/${projectid}`);
                    }}>
                        <ListItemIcon>{<SettingsRoundedIcon />}</ListItemIcon>
                        <ListItemText primary={"Project Settings"} />
                    </ListItemButton>
                </ListItem>
            </List>

            <div style={{ paddingLeft: 12, paddingRight: 12 }}>
                <Divider />
            </div>

            <List dense>
                {mainListItems.map((item, index) => (
                    <ListItem key={index} disablePadding sx={{ display: 'block' }}>
                        <ListItemButton selected={item.text === dashboardid} onClick={() => {
                            navigate(`/projects/${projectid}/${item.text}`);
                        }}>
                            <ListItemIcon>{item.icon}</ListItemIcon>
                            <ListItemText primary={item.text} />
                        </ListItemButton>
                    </ListItem>
                ))}
            </List>

            <Box sx={{ flexGrow: 1, minHeight: 0 }} />
        </Stack>
    );
}
