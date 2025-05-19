import Stack from '@mui/material/Stack';
import { Box, Divider, Typography } from '@mui/material';
import { useNavigate, useParams } from "react-router";
import AddWidgetTypePicker from './AddWidgetTypePicker';
import { Widget } from '../models/Widget';
import SATextField from '../components/TextField';

type AddWidgetTypePickerProps = {
    widget: Widget;
    setWidget: React.Dispatch<React.SetStateAction<Widget>>;
};

export default function AddWidgetSettings(
    { widget, setWidget }: AddWidgetTypePickerProps
) {
    const navigate = useNavigate();

    return (
        <Stack direction="column" spacing={1.5} sx={{ px: 1.5 }}>
            <Typography
                variant="h5"
                component="h1"
                fontWeight={700}
                sx={{ pt: 3, pb: 0 }}
            >
                Add Widget
            </Typography>

            <Typography
                fontWeight="bold"
                color="gray"
                sx={{ pt: 1.5, pb: 0 }}
            >
                Chart
            </Typography>

            <SATextField
                id="title"
                label="Title"
                variant="outlined"
                fullWidth
                value={widget.title}
                onChange={(e) => setWidget({ ...widget, title: e.target.value })}
            />

            <AddWidgetTypePicker
                selection={widget.type}
                onChange={(value) => {
                    setWidget({ ...widget, type: value });
                }}
            />

            <Typography
                fontWeight="bold"
                color="gray"
                sx={{ pt: 1.5, pb: 0 }}
            >
                Data
            </Typography>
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