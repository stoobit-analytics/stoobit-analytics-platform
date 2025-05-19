import { styled } from '@mui/material/styles';
import MuiDrawer, { drawerClasses } from '@mui/material/Drawer';
import AddWidgetSettings from './AddWidgetSettings';
import { Widget } from '../models/Widget';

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
            <AddWidgetSettings widget={widget} setWidget={setWidget} />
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