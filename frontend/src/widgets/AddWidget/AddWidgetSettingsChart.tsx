import Stack from '@mui/material/Stack';
import { Typography } from '@mui/material';
import AddWidgetTypePicker from './AddWidgetTypePicker';
import SATextField from '../../components/TextField';
import {WidgetDto} from "../../api/generated";

type AddWidgetTypePickerProps = {
    widget: WidgetDto;
    setWidget: React.Dispatch<React.SetStateAction<WidgetDto>>;
};

export default function AddWidgetSettingsChart(
    { widget, setWidget }: AddWidgetTypePickerProps
) {
    return (
        <Stack direction="column" spacing={2} sx={{ px: 2, pb: 3 }}>
            <Typography
                fontWeight="bold"
                color="text.secondary"
                sx={{ pt: 2, pb: 0 }}
            >
                Type
            </Typography>


            <AddWidgetTypePicker
                selection={widget.type}
                onChange={(value) => {
                    if (value === "number") {
                        setWidget({ ...widget, type: value, breakdown: "" });
                    } else {
                        setWidget({ ...widget, type: value });
                    }
                }}
            />

            <Typography
                fontWeight="bold"
                color="text.secondary"
                sx={{ pt: 2, pb: 0 }}
            >
                About
            </Typography>

            <SATextField
                id="title"
                label="Title"
                variant="outlined"
                fullWidth
                value={widget.title}
                onChange={(e) => setWidget({ ...widget, title: e.target.value })}
            />
            <SATextField
                id="description"
                label="Description"
                variant="outlined"
                fullWidth
                multiline
                rows={5}
                value={widget.description}
                onChange={(e) => setWidget({ ...widget, description: e.target.value })}
            />
        </Stack>
    );
}