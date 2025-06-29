import { Box, Button, FormControl, InputLabel, MenuItem, Select, Stack, Typography } from "@mui/material";
import { SACheckbox } from "../../components/SACheckbox";
import SATextField from "../../components/TextField";
import { AddRounded } from "@mui/icons-material";
import { useState } from "react";
import AddFilterSheet from "./AddWidgetFilterSheet";
import { Tag, Widget } from "../../models/Widget";
import AddWidgetBreakdownPicker from "./AddWidgetBreakdownPicker";

type AddWidgetTypePickerProps = {
    widget: Widget;
    setWidget: React.Dispatch<React.SetStateAction<Widget>>;
};

export default function AddWidgetSettingsData(
    { widget, setWidget }: AddWidgetTypePickerProps
) {
    function breakdownChange(newType: string) {
        let newBreakdown = "";

        if (newType === "name") {
            newBreakdown = newType;
        } else if (widget.breakdown.startsWith("default")) {
            newBreakdown = widget.breakdown.replace("default", "custom");
        } else if (widget.breakdown.startsWith("custom")) {
            newBreakdown = widget.breakdown.replace("custom", "default");
        } else {
            newBreakdown = newType;
        }

        setWidget({ ...widget, breakdown: newBreakdown });
    }

    const [showBreakdownPicker, setShowBreakdownPicker] = useState(false);

    const [addFilter, setAddFilter] = useState(false);
    const [selectedFilter, setSelectedFilter] = useState<Tag | undefined>();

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
                                color: (widget.breakdown === "" || widget.breakdown === "default") ? 'primary.main' : "black"
                            }}>
                                {
                                    (widget.breakdown === "" || widget.breakdown === "default") ? "Select Metric" :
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