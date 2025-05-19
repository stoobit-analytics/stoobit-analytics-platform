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
                        Data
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