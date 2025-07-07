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

    function groupBreakDownChange(newType: string) {
        let newBreakdown = "";

        console.log(newType)
        if (newType === "name") {
            newBreakdown = newType;
        } else if (newType === 'none') {
            newBreakdown = '';
        } else if (newType === 'default') {
            if (widget.group?.key.startsWith('custom')) {
                newBreakdown = widget.group.key.replace('custom', 'default')
            } else { newBreakdown = 'default'; }
        } else if (newType === 'custom') {
            if (widget.group?.key.startsWith('default')) {
                newBreakdown = widget.group.key.replace('default', 'custom')
            } else { newBreakdown = 'custom'; }
        }

        setWidget({ ...widget, group: { key: newBreakdown, values: [] } });
    }

    const type = (() => {
        if (widget.breakdown === "name") return "name";
        if (widget.breakdown.startsWith("default")) return "default";
        if (widget.breakdown.startsWith("custom")) return "custom";
        return undefined;
    })();

    const groupType = (() => {
        if (widget.group?.key === "name") return "name";
        if (widget.group?.key.startsWith("default")) return "default";
        if (widget.group?.key.startsWith("custom")) return "custom";
        return undefined;
    })();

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
                            <FormControl fullWidth>
                                <InputLabel id="demo-simple-select-label">Type</InputLabel>
                                <Select
                                    labelId="demo-simple-select-label"
                                    id="demo-simple-select"
                                    MenuProps={{
                                        PaperProps: {
                                            sx: {
                                                borderRadius: 2,
                                                mt: 0.5,
                                                boxShadow: '0 2px 6px rgba(0, 0, 0, 0.1)',
                                            },
                                        },
                                    }}
                                    sx={{ borderRadius: 2.4 }}
                                    value={groupType}
                                    label="Type"
                                    onChange={(event) => groupBreakDownChange(event.target.value)}
                                >
                                    <MenuItem value="none">None</MenuItem>
                                    <MenuItem value="name">Event</MenuItem>
                                    <MenuItem value="default">Default Property</MenuItem>
                                    <MenuItem value="custom">Custom Property</MenuItem>
                                </Select>
                            </FormControl>

                        </>
                    }
                })()
            }

            {(widget.group?.key.startsWith("default") || widget.group?.key.startsWith("custom")) && (
                <SATextField
                    id="metrics.group.key"
                    label="Key"
                    variant="outlined"
                    fullWidth
                    value={widget.group.key.replace(/^(custom|default)/, "")}
                    onChange={(e) => {
                        setWidget({
                            ...widget,
                            group: { key: groupType! + e.target.value, values: [] }
                        })
                    }
                    }
                    slotProps={{
                        input: {
                            sx: {
                                borderRadius: 2.4,
                                fontFamily: "monospace",
                            },
                        },
                    }}
                />
            )}
        </Stack >
    );
}