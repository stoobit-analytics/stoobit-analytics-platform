import React, { useEffect, useState } from 'react';
import { Box, Stack, Typography, Button, Dialog, FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import SATextField from '../../components/TextField';
import { Tag, Widget } from '../../models/Widget';
import AddWidgetBreakdownPicker from './AddWidgetBreakdownPicker';

interface CenterSheetProps {
    open: boolean; onClose: () => void;
    width?: number | string;

    widget: Widget;
    setWidget: React.Dispatch<React.SetStateAction<Widget>>;

    defaultFilter?: Tag;
}

export default function AddWidgetFilterPicker({
    open, onClose,
    widget, setWidget,
    defaultFilter,
    width = 500, ...rest

}: CenterSheetProps) {

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (defaultFilter) {
            setWidget(prev => ({
                ...prev,
                filters: prev.filters.filter(f => f.key !== defaultFilter.key)
            }));
        }

        setWidget(prev => ({
            ...prev,
            filters: [...prev.filters, filter],
        }));

        onClose();
    }

    const [values, setValues] = useState("");
    const [filter, setFilter] = useState<Tag>({
        key: "",
        values: []
    });

    function breakdownChange(newType: string) {
        let newKey = "";

        if (newType === "name") {
            newKey = newType;
        } else if (filter.key.startsWith("default")) {
            newKey = filter.key.replace("default", "custom");
        } else if (filter.key.startsWith("custom")) {
            newKey = filter.key.replace("custom", "default");
        } else {
            newKey = newType;
        }

        setFilter({ ...filter, key: newKey });
    }

    const type = (() => {
        if (filter.key === "name") return "name";
        if (filter.key.startsWith("default")) return "default";
        if (filter.key.startsWith("custom")) return "custom";

        return undefined;
    })();

    useEffect(() => {
        if (defaultFilter) {
            setFilter(defaultFilter);
            setValues(defaultFilter.values.join(", "));
        } else {
            setValues("");
            setFilter({
                key: "",
                values: []
            });
        }
    }, [defaultFilter, open])

    return (
        <Dialog
            open={open}
            onClose={onClose}
            sx={{
                '& .MuiPaper-root': {
                    borderRadius: 3,
                    padding: 1,
                    paddingTop: 0,
                    width,
                    maxWidth: '90vw',
                    textAlign: 'center',
                    boxShadow: 0,
                },
            }}
            {...rest}
        >

            <AddWidgetBreakdownPicker
                title={"Filter"}
                open={ false }
                onClose={() => { }}
                selection={""}
                update={() => { }}
            />

            <form onSubmit={handleSubmit}>
                <Stack
                    spacing={2}
                    sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignSelf: 'center',
                        justifyContent: 'flex-start',
                        padding: (theme) => theme.spacing(4),
                        paddingTop: (theme) => theme.spacing(3),
                    }}
                >
                    <Typography
                        align="center"
                        variant="h6"
                        component="h1"
                        fontWeight={600}
                        sx={{ margin: 1 }}
                        paddingTop={(theme) => theme.spacing(0.7)}
                        paddingBottom={(theme) => theme.spacing(2)}
                    >
                        {!defaultFilter ? "Add Filter" : "Edit Filter"}
                    </Typography>

                    <Stack direction="row" alignItems="center" spacing={2}>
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
                                sx={{ borderRadius: 2.4, }}
                                value={type}
                                label="Type"
                                onChange={(event) => { breakdownChange(event.target.value) }}
                            >
                                <MenuItem value={"name"}>Event</MenuItem>
                                <MenuItem value={"default"}>Default Property</MenuItem>
                                <MenuItem value={"custom"}>Custom Property</MenuItem>
                            </Select>
                        </FormControl>

                        <SATextField
                            id="filter.key"
                            label="Key"
                            variant="outlined"
                            fullWidth
                            value={filter.key.replace(/^(custom|default|name)/, "")}
                            disabled={!(filter.key.startsWith("default") || filter.key.startsWith("custom"))}
                            onChange={(e) => setFilter({ ...filter, key: type! + e.target.value })}
                            slotProps={{
                                input: {
                                    sx: {
                                        borderRadius: 2.4,
                                        fontFamily: 'monospace'
                                    },
                                }
                            }}
                        />
                    </Stack>

                    <SATextField
                        helperText={"Enter each value separated by a comma."}
                        variant="filled"
                        label="Values"
                        value={values}
                        onChange={(e) => {
                            setValues(e.target.value)
                            const tags = e.target.value
                                .split(',')
                                .map(s => s.trim())
                                .filter(s => s.length > 0);

                            setFilter(prev => ({
                                ...prev, values: tags,
                            }));
                        }}
                    />

                    <Stack direction="row" alignItems="center" paddingTop="27px" height="45px">
                        <Button
                            variant="outlined"
                            color={defaultFilter ? "error" : "primary"}
                            disableElevation
                            onClick={() => {
                                if (defaultFilter) {
                                    setWidget(prev => ({
                                        ...prev,
                                        filters: prev.filters.filter(f => f.key !== defaultFilter.key)
                                    }));
                                }

                                onClose();
                            }}
                            sx={{
                                height: 45,
                                borderRadius: 2.4,
                            }}
                        >
                            {defaultFilter ? "Delete" : "Cancel"}
                        </Button>

                        <Box flexGrow={1} />

                        <Button
                            variant={defaultFilter ? "outlined" : "contained"}
                            disableElevation
                            disabled={
                                filter.key === "" ||
                                filter.key === "custom" ||
                                filter.key === "default" ||
                                filter.values.length === 0
                            }
                            type="submit"
                            sx={{
                                height: 45,
                                width: 130,
                                borderRadius: 2.4,
                            }}
                        >
                            {defaultFilter ? "Edit" : "Add"}
                        </Button>
                    </Stack>
                </Stack>
            </form>
        </Dialog>
    );
}
