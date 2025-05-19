import { styled } from '@mui/material/styles';
import MuiDrawer, { drawerClasses } from '@mui/material/Drawer';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import AddWidgetTypePicker from './AddWidgetTypePicker';
import AddWidgetSettings from './AddWidgetSettings';
import { Widget } from '../models/Widget';
import SATextField from '../components/TextField';
import { Stack, Typography } from '@mui/material';

type AddWidgetTypePickerProps = {
    widget: Widget;
    setWidget: React.Dispatch<React.SetStateAction<Widget>>;
};

export default function AddWidgetSidebar(
    { widget, setWidget }: AddWidgetTypePickerProps
) {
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
            <Stack direction="column" spacing={2.2}>
                <Box
                    sx={{
                        p: 1.5,
                        paddingBottom: 0,
                        paddingTop: 2
                    }}
                >
                    <Typography
                        fontWeight={"bold"}
                        color='gray'
                    >
                        Chart
                    </Typography>
                </Box>

                <Box
                    sx={{
                        display: 'flex',
                        mt: 'calc(var(--template-frame-height, 0px) + 4px)',
                        p: 1.5,
                        paddingTop: 2,
                        paddingBottom: 0
                    }}
                >
                    <SATextField
                        id="title"
                        label="Title"
                        variant="outlined"
                        style={{ width: "100%" }}
                        value={widget.title}
                        onChange={(e) => setWidget({ ...widget, title: e.target.value })}
                    />
                </Box>

                <Box
                    sx={{
                        display: 'flex',
                        mt: 'calc(var(--template-frame-height, 0px) + 4px)',
                        p: 1.5,
                        paddingTop: 0,
                        paddingBottom: 2
                    }}
                >
                    <AddWidgetTypePicker
                        selection={widget.type}
                        onChange={(value) => {
                            setWidget({ ...widget, type: value });
                        }}
                    />
                </Box>
            </Stack>
            <Divider />
            <Box
                sx={{
                    overflow: 'auto',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                }}
            >
                <AddWidgetSettings widget={widget} setWidget={setWidget}/>
            </Box>

        </Drawer >
    );
}

const drawerWidth = 310;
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