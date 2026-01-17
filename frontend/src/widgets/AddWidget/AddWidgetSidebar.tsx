import { styled } from '@mui/material/styles';
import MuiDrawer, { drawerClasses } from '@mui/material/Drawer';
import { Box, Tab, Tabs, Typography } from '@mui/material';
import { useState } from 'react';
import { TabPanel } from '../../components/TabPanel';
import AddWidgetSettingsChart from './AddWidgetSettingsChart';
import AddWidgetSettingsData from './AddWidgetSettingsData';
import {WidgetDto} from "../../api/generated";

type AddWidgetTypePickerProps = {
    widget: WidgetDto;
    setWidget: React.Dispatch<React.SetStateAction<WidgetDto>>;
};

export default function AddWidgetSidebar(
    { widget, setWidget }: AddWidgetTypePickerProps
) {
    const [tab, setTab] = useState('chart');
    const handleChange = (event: React.SyntheticEvent, newValue: string) => {
        setTab(newValue);
    };

    return (
        <Drawer
            variant="permanent"
            anchor="right"
            sx={{
                display: { xs: 'none', md: 'block' },
                [`& .${drawerClasses.paper}`]: {
                    backgroundColor: 'background.paper',
                },
            }}
        >

            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                <Typography
                    variant="h5"
                    component="h1"
                    fontWeight={700}
                    sx={{ p: 1.5, pt: 3 }}
                >
                    Add Widget
                </Typography>


                <Tabs value={tab} onChange={handleChange} aria-label="basic tabs example">
                    <Tab label="Widget" value={'chart'} />
                    <Tab label="Data" value={'data'} />
                    {/* <Tab label="Preview" value={'preview'} /> */}
                </Tabs>
            </Box>

            <TabPanel index={'chart'} value={tab}>
                <AddWidgetSettingsChart widget={widget} setWidget={setWidget} />
            </TabPanel>
            
            <TabPanel index={'data'} value={tab}>
                <AddWidgetSettingsData widget={widget} setWidget={setWidget} />
            </TabPanel>

            <TabPanel index={'preview'} value={tab}>
                <Typography
                    component="pre"
                    sx={{
                        fontFamily: 'monospace',
                        backgroundColor: '#f5f5f5',
                        padding: 2,
                        borderRadius: 1,
                        overflowX: 'auto',
                        overflowY: 'none',
                        whiteSpace: 'pre',
                    }}
                >
                    {JSON.stringify(widget, null, 2)}
                </Typography>
            </TabPanel>
        </Drawer >
    );
}

const drawerWidth = 330;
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