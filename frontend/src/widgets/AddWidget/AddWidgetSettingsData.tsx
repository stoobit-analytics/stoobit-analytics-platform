import { AddRounded, DeleteRounded } from "@mui/icons-material";
import { Stack, Typography, Box, Button } from "@mui/material";
import { useState } from "react";
import { SACheckbox } from "../../components/SACheckbox";
import { Tag } from "../../models/Widget";
import AddWidgetBreakdownPicker from "./AddWidgetBreakdownPicker";
import AddWidgetFilterPicker from "./AddWidgetFilterPicker";
import {WidgetDto} from "../../api/generated";

type AddWidgetTypePickerProps = {
    widget: WidgetDto;
    setWidget: React.Dispatch<React.SetStateAction<WidgetDto>>;
};

export default function AddWidgetSettingsData(
    { widget, setWidget }: AddWidgetTypePickerProps
) {

    const [showBreakdownPicker, setShowBreakdownPicker] = useState(false);
    const [showGroupPicker, setShowGroupPicker] = useState(false);

    const [addFilter, setAddFilter] = useState(false);
    const [selectedFilter, setSelectedFilter] = useState<Tag | undefined>();

    function isPrimary(value: string) {
        return value === "" || value === "default" || value === "custom"
    }

    function pickerTitle(value: string, isGroup: boolean = false) {
        return (isPrimary(value)) ? (isGroup ? "Select Group" : "Select Metric") :
            value === "name" ? "Event" :
                value.replace(/^(custom|default)/, "")
    }

    function deleteDisabled() {
        return (["", "default", "custom"].includes(widget.group?.key ?? ""))
    }

    return (
        <Stack direction="column" spacing={2} sx={{ px: 2, pb: 3 }}>
            <Typography
                fontWeight="bold"
                color="text.secondary"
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
                                color: (isPrimary(widget.breakdown)) ? 'primary.main' : "text.primary"
                            }}>
                                {pickerTitle(widget.breakdown)}
                            </Typography>
                            <Box flexGrow={1} />
                        </Box>
                    );
                }
                return null;
            })()}

            <AddWidgetBreakdownPicker
                title="Metrics"
                open={showBreakdownPicker}
                onClose={() => {
                    setShowBreakdownPicker(false);
                }}
                selection={widget.breakdown}
                update={(value) => {
                    setWidget(prev => ({
                        ...prev,
                        breakdown: value
                    }));
                }}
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
                <Typography fontWeight="bold" color="text.secondary">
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
                    <AddRounded sx={{ color: "text.secondary", ":hover": { color: "text.primary" } }} />
                </Button>
            </Stack>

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
                            color: "text.secondary"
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
                                color="text.secondary"
                                sx={{ pt: 2, pb: 0 }}
                            >
                                Groups
                            </Typography>
                            <Stack direction={"row"} spacing={1.6}>
                                <Box
                                    onClick={() => {
                                        setShowGroupPicker(true);
                                    }}
                                    sx={{
                                        flex: 1,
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
                                    <Typography
                                        sx={{
                                            marginLeft: 1,
                                            color: isPrimary(widget.group?.key ?? "") ? 'primary.main' : 'text.primary',
                                        }}
                                    >
                                        {pickerTitle(widget.group?.key ?? "", true)}
                                    </Typography>
                                    <Box flexGrow={1} />
                                </Box>

                                <Button
                                    onClick={() => {
                                        setWidget({
                                            ...widget,
                                            group: { key: "", values: [] }
                                        })
                                    }}
                                    disabled={deleteDisabled()}
                                    variant="outlined"
                                    sx={{
                                        flex: 1,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        borderColor: 'error.main',
                                        color: 'error.main',
                                        borderRadius: 2.4,
                                        padding: '3.5px 5px',
                                        minHeight: '56px',
                                        maxWidth: '56px',
                                        minWidth: '56px',
                                        '&:hover': {
                                            backgroundColor: 'transparent',
                                            borderColor: 'error.main',
                                            color: 'error.main',
                                        },
                                        '&.Mui-disabled': {
                                            borderColor: 'grey.500',
                                            color: 'grey.500',
                                            opacity: 0.5,
                                        },
                                    }}
                                >
                                    <DeleteRounded sx={{
                                        color: deleteDisabled() ? 'grey.500' : 'error.main'
                                    }} />
                                </Button>
                            </Stack>
                        </>
                    }
                })()
            }

            <AddWidgetBreakdownPicker
                title="Groups"
                open={showGroupPicker}
                onClose={() => {
                    setShowGroupPicker(false);
                }}
                selection={widget.group?.key ?? ""}
                update={(value) => {
                    setWidget({
                        ...widget,
                        group: { key: value, values: [] }
                    })
                }}
            />

             <AddWidgetFilterPicker
                open={addFilter}
                onClose={() => {
                    setAddFilter(false);
                    setSelectedFilter(undefined);
                }}
                setWidget={setWidget}
                defaultFilter={selectedFilter}
            />

        </Stack >
    );
}