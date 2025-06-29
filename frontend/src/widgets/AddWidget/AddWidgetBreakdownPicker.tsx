import React, { useEffect, useState } from 'react';
import { Box, Typography, Dialog, List, ListItem, ListItemText, ListItemButton, Collapse, Fade, Button } from '@mui/material';
import { Tag, Widget } from '../../models/Widget';

interface CenterSheetProps {
    open: boolean; onClose: () => void;
    width?: number | string;

    widget: Widget;
    setWidget: React.Dispatch<React.SetStateAction<Widget>>;

    defaultFilter?: Tag;
}

export default function AddWidgetBreakdownPicker({
    open, onClose,
    widget, setWidget,
    defaultFilter,
    width = 500, ...rest

}: CenterSheetProps) {

    const [selectedCategory, setSelectedCategory] = useState<number | null>(null);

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


    function showDetail() {
        return widget.breakdown.startsWith("default") ||
            widget.breakdown.startsWith("custom")
    }

    function close() {
        if (widget.breakdown === "default") {
            setWidget(prev => ({
                ...prev,
                breakdown: ""
            }));
        }

        onClose();
    }

    return (
        <Dialog
            open={open}
            onClose={close}
            sx={{
                '& .MuiPaper-root': {
                    borderRadius: 3,
                    paddingTop: 0,

                    height: 350,
                    maxWidth: '90vw',
                    textAlign: 'center',
                    boxShadow: 0,
                },
            }}
            {...rest}
        >
            <Box display="flex" height="100%" width="100%">
                <Box
                    width="230px"
                    bgcolor="background.paper"
                    borderRight={1}
                    borderColor="divider"
                    p={2}
                    textAlign="left"
                    height="100%"
                    display="flex"
                    flexDirection="column"
                >
                    <Typography
                        variant="h6"
                        gutterBottom
                        paddingLeft={0.9}
                        paddingTop={0.4}
                    >
                        Metrics
                    </Typography>

                    <List dense>
                        <ListItem disablePadding sx={{ display: 'block' }}>
                            <ListItemButton
                                selected={widget.breakdown === "name"}
                                onClick={() => {
                                    setWidget(prev => ({
                                        ...prev,
                                        breakdown: "name"
                                    }));
                                    onClose();
                                }}
                                sx={listItem}
                            >
                                <ListItemText primary="Events" />
                            </ListItemButton>
                        </ListItem>

                        <ListItem disablePadding sx={{ display: 'block' }}>
                            <ListItemButton
                                 selected={
                                    widget.breakdown.startsWith("default") ||
                                    widget.breakdown.startsWith("custom")
                                }
                                onClick={() => {
                                    setWidget(prev => ({
                                        ...prev,
                                        breakdown: "default"
                                    }));
                                }}
                                sx={listItem}
                            >
                                <ListItemText primary="Properties" />
                            </ListItemButton>
                        </ListItem>

                        <ListItem disablePadding sx={{ display: 'block' }}>
                            <ListItemButton
                                selected={widget.breakdown.startsWith("appstore")}
                                onClick={() => {

                                }}
                                sx={listItem}
                            >
                                <ListItemText primary="AppStore Connect" />
                            </ListItemButton>
                        </ListItem>
                    </List>

                    <Box flexGrow={1} />

                    <Button
                        variant="outlined"
                        disableElevation
                        onClick={close}
                        sx={{
                            height: 45,
                            borderRadius: 2.4,
                            mt: 3,
                            mx: 3
                        }}
                    >
                        Cancel
                    </Button>
                </Box>

                <Collapse in={showDetail()} timeout={300} unmountOnExit orientation="horizontal">
                    <Fade in={showDetail()}>
                        <Box
                            p={2}
                            width={300}
                            height="100%"
                            overflow="auto"
                        >
                            <List dense>
                                {(() => {
                                    const items = [];
                                    for (let i = 0; i < 10; i++) {
                                        items.push(
                                            <ListItem key={i} disablePadding sx={{ display: 'block' }}>
                                                <ListItemButton
                                                    selected={selectedCategory === i}
                                                    onClick={() => {
                                                        setSelectedCategory(i);
                                                        breakdownChange("name");
                                                    }}
                                                    sx={listItem}
                                                >
                                                    <ListItemText primary="Events" />
                                                </ListItemButton>
                                            </ListItem>
                                        );
                                    }
                                    return items;
                                })()}
                            </List>
                        </Box>
                    </Fade>
                </Collapse>
            </Box>
        </Dialog>

    );
}

const listItem = {
    my: 0.5,
    paddingY: 0.8,
    borderRadius: 2,
    '&.Mui-selected': {
        borderRadius: 2,
    },
    '& .MuiListItemIcon-root': {
        minWidth: 32,
        mr: 1,
    },
};