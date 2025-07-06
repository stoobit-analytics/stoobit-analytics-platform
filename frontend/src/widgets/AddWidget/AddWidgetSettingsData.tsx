import { AddRounded } from "@mui/icons-material";
import { Stack, Typography, Box, Button } from "@mui/material";
import { useState } from "react";
import { SACheckbox } from "../../components/SACheckbox";
import SATextField from "../../components/TextField";
import { Widget, Tag } from "../../models/Widget";
import AddWidgetBreakdownPicker from "./AddWidgetBreakdownPicker";
import AddFilterSheet from "./AddWidgetFilterSheet";


type AddWidgetTypePickerProps = {
    widget: Widget;
    setWidget: React.Dispatch<React.SetStateAction<Widget>>;
};

export default function AddWidgetSettingsData(
    { widget, setWidget }: AddWidgetTypePickerProps
) {
    const [showBreakdownPicker, setShowBreakdownPicker] = useState(false);

    const [addFilter, setAddFilter] = useState(false);
    const [selectedFilter, setSelectedFilter] = useState<Tag | undefined>();

    function isPrimary() {
        return widget.breakdown === "" || widget.breakdown === "default" || widget.breakdown === "custom"
    }

    return (
        <Stack direction="column" spacing={2} sx={{ px: 2, pb: 3 }}>
            <Typography
                fontWeight="bold"
                color="gray"
                sx={{ pt: 2, pb: 0 }}
            >
                Metrics
            </Typography>

            {(() => {
                if (widget.type !== "number") {
                    return (
                        <Box
                            onClick={() => {
                                setShowBreakdownPicker(true);
                            }}
                            sx={{
                                display: 'flex',
                                alignItems: 'center',
                                border: '1px solid',
                                borderColor: 'primary.main',
                                borderRadius: 2.4,
                                padding: '3.5px 5px',
                                minHeight: '56px',
                                cursor: 'pointer',
                            }}
                        >
                            <Typography sx={{
                                marginLeft: 1,
                                color: (isPrimary()) ? 'primary.main' : "black"
                            }}>
                                {
                                    (isPrimary()) ? "Select Metric" :
                                        widget.breakdown === "name" ? "Event" :
                                            widget.breakdown.replace(/^(custom|default)/, "")
                                }
                            </Typography>
                            <Box flexGrow={1} />
                        </Box>
                    );
                }
                return null;
            })()}

            <AddWidgetBreakdownPicker
                open={showBreakdownPicker}
                onClose={() => {
                    setShowBreakdownPicker(false);
                }}
                widget={widget} setWidget={setWidget}
                defaultFilter={selectedFilter}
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

            <Stack direction="row" alignItems="center" sx={{ pt: 2, pb: 0 }}>
                <Typography fontWeight="bold" color="gray">
                    Filters
                </Typography>
                <Box flexGrow={1} />
                <Button
                    disableRipple
                    style={{ backgroundColor: 'transparent' }}
                    onClick={() => {
                        setAddFilter(true)
                    }}
                    sx={{
                        minWidth: 0,
                        padding: 0,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                >
                    <AddRounded sx={{ color: "gray" }} />
                </Button>
            </Stack>

            <AddFilterSheet
                open={addFilter}
                onClose={() => {
                    setAddFilter(false);
                    setSelectedFilter(undefined);
                }}
                widget={widget} setWidget={setWidget}
                defaultFilter={selectedFilter}
            />

            {
                widget.filters.map((filter) => (
                    <Box
                        onClick={() => {
                            setSelectedFilter(filter);
                            setAddFilter(true);
                        }}
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            border: '1px solid',
                            borderColor: 'primary.main',
                            borderRadius: 2.4,
                            padding: '3.5px 5px',
                            minHeight: '56px',
                            cursor: 'pointer',
                        }}
                    >
                        <Typography sx={{
                            marginLeft: 1,

                        }}>
                            {filter.key === "name" ? "Event" : filter.key.replace(/^(custom|default)/, "")}
                        </Typography>
                        <Box flexGrow={1} />
                        <Typography sx={{
                            marginRight: 1,
                            color: "gray"
                        }}>
                            {filter.values.length}
                        </Typography>
                    </Box>
                ))
            }

            {
                (() => {
                    if (widget.type === "bar") {
                        return <>
                            <Typography
                                fontWeight="bold"
                                color="gray"
                                sx={{ pt: 2, pb: 0 }}
                            >
                                Groups
                            </Typography>
                            <SATextField
                                id="groups.key"
                                label="Key"
                                variant="outlined"
                                fullWidth
                                value={widget.group?.key}
                                onChange={(e) => setWidget({
                                    ...widget, group: {
                                        key: e.target.value,
                                        values: widget.group?.values || []
                                    }
                                })}
                                slotProps={{
                                    input: {
                                        sx: {
                                            borderRadius: 2.4,
                                            fontFamily: 'monospace'
                                        },
                                    }
                                }}
                            />
                        </>
                    }
                })()
            }
        </Stack >
    );
}