import React, { useEffect, useState } from 'react';
import { Box, Stack, Typography, Button, Dialog, FormControl, InputLabel, MenuItem, Select, List, ListItem, ListItemText, ListItemButton, ListItemIcon, Collapse, Fade } from '@mui/material';
import SATextField from '../../components/TextField';
import { Tag, Widget } from '../../models/Widget';
import { FormatListBulletedRounded, StarBorderRounded, SettingsRounded, TuneRounded } from '@mui/icons-material';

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

    return (
        <Dialog
            open={open}
            onClose={onClose}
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
                >
                    <Typography variant="h6"
                        gutterBottom
                        paddingLeft={0.9}
                        paddingTop={0.4}
                    >
                        Metrics
                    </Typography>
                    <List dense>
                        <ListItem disablePadding sx={{ display: 'block' }}>
                            <ListItemButton
                                selected={selectedCategory === 0}
                                onClick={() => {
                                    setSelectedCategory(0);
                                    breakdownChange("name");
                                }}
                                sx={listItem}
                            >
                                <ListItemText primary="Events" />
                            </ListItemButton>
                        </ListItem>

                        <ListItem disablePadding sx={{ display: 'block' }}>
                            <ListItemButton
                                selected={selectedCategory === 1}
                                onClick={() => {
                                    setSelectedCategory(1);
                                    breakdownChange("defaultCategory");
                                }}
                                sx={listItem}
                            >
                                <ListItemText primary="Properties" />
                            </ListItemButton>
                        </ListItem>

                        <ListItem disablePadding sx={{ display: 'block' }}>
                            <ListItemButton
                                selected={selectedCategory === 2}
                                onClick={() => {
                                    setSelectedCategory(2);
                                    breakdownChange("customGroup");
                                }}
                                sx={listItem}
                            >
                                <ListItemText primary="AppStore Connect" />
                            </ListItemButton>
                        </ListItem>
                    </List>
                </Box>

                <Collapse in={selectedCategory !== 0} timeout={300} unmountOnExit orientation="horizontal">
                    <Fade in={selectedCategory !== 0} timeout={300}>
                        <Box p={2} width={300}>
                            <form onSubmit={handleSubmit}>
                                <List dense>
                                    <ListItem disablePadding sx={{ display: 'block' }}>
                                        <ListItemButton
                                            selected={selectedCategory === 0}
                                            onClick={() => {
                                                setSelectedCategory(0);
                                                breakdownChange("name");
                                            }}
                                            sx={listItem}
                                        >
                                            <ListItemText primary="Events" />
                                        </ListItemButton>
                                    </ListItem>

                                    <ListItem disablePadding sx={{ display: 'block' }}>
                                        <ListItemButton
                                            selected={selectedCategory === 1}
                                            onClick={() => {
                                                setSelectedCategory(1);
                                                breakdownChange("defaultCategory");
                                            }}
                                            sx={listItem}
                                        >
                                            <ListItemText primary="Properties" />
                                        </ListItemButton>
                                    </ListItem>

                                    <ListItem disablePadding sx={{ display: 'block' }}>
                                        <ListItemButton
                                            selected={selectedCategory === 2}
                                            onClick={() => {
                                                setSelectedCategory(2);
                                                breakdownChange("customGroup");
                                            }}
                                            sx={listItem}
                                        >
                                            <ListItemText primary="AppStore Connect" />
                                        </ListItemButton>
                                    </ListItem>
                                </List>
                            </form>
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