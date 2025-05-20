import { Box, Stack, Typography } from "@mui/material";
import { SACheckbox } from "../components/SACheckbox";
import { Widget } from "../models/Widget";
import SATextField from "../components/TextField";

type AddWidgetTypePickerProps = {
    widget: Widget;
    setWidget: React.Dispatch<React.SetStateAction<Widget>>;
};

export default function AddWidgetSettingsData(
    { widget, setWidget }: AddWidgetTypePickerProps
) {
    return (
        <Stack direction="column" spacing={2} sx={{ px: 2, pb: 3 }}>
            <Typography
                fontWeight="bold"
                color="gray"
                sx={{ pt: 2, pb: 0 }}
            >
                Metrics
            </Typography>

            <SATextField
                id="metric"
                label="Metric"
                variant="outlined"
                fullWidth
                value={widget.title}
                onChange={(e) => setWidget({ ...widget, title: e.target.value })}
            />
            <Box
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    border: '1px solid #C4C4C4',
                    borderRadius: 2.4,
                    padding: '3.5px 5px',
                    minHeight: '56px',
                }}
            >
                <Typography sx={{ marginLeft: 1 }}>Unique Users</Typography>
                <Box flexGrow={1} />
                <SACheckbox
                    checked={widget.unique_users}
                    onChange={(e) => setWidget({ ...widget, unique_users: e.target.checked })}
                />
            </Box>
            <Typography
                fontWeight="bold"
                color="gray"
                sx={{ pt: 2, pb: 0 }}
            >
                Filters
            </Typography>
            <SATextField
                id="filters"
                label="Filters"
                variant="outlined"
                fullWidth
                value={widget.title}
                onChange={(e) => setWidget({ ...widget, title: e.target.value })}
            />
            {(() => {
                if (widget.type !== "pie") {
                    return <>
                        <Typography
                            fontWeight="bold"
                            color="gray"
                            sx={{ pt: 2, pb: 0 }}
                        >
                            Groups
                        </Typography>
                        <SATextField
                            id="groups"
                            label="Groups"
                            variant="outlined"
                            fullWidth
                            value={widget.title}
                            onChange={(e) => setWidget({ ...widget, title: e.target.value })}
                        />
                    </>
                }
            })()}
        </Stack>);
}