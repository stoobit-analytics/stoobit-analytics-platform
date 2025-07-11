import { useEffect, useState } from 'react';
import { Box, Typography, Dialog, List, ListItem, ListItemText, ListItemButton, Collapse, Fade, Button } from '@mui/material';
import { useNavigate, useParams } from 'react-router';
import { authenticatedFetch } from '../../utils/authentication';
import { backendURL } from '../../utils/defaults';

interface CenterSheetProps {
    title: string;

    open: boolean; onClose: () => void;
    width?: number | string;

    selection: string;
    update: (value: string) => void;

    onSelection?: () => void;
}

export default function AddWidgetBreakdownPicker({
    title,
    open, onClose,
    selection, update,
    width = 500,
    onSelection,
    ...rest
}: CenterSheetProps) {
    const navigate = useNavigate();
    const { projectid } = useParams();

    const [object, setObject] = useState<any>({});

    useEffect(() => {
        authenticatedFetch(backendURL + `/metrics/keys/${projectid}`, {
            method: "POST",
        })
            .then(json => {
                if (json.status === 401) navigate("/signin");
                return json.json();
            })
            .then((result) => {
                setObject(result);
            })
            .catch(() => {
                onClose();
            });
    }, [open])

    function showDetail() {
        return selection.startsWith("default") ||
            selection.startsWith("custom")
    }

    function close() {
        if (selection === "default") {
            update("");
        }

        onClose();
    }

    function prefix() {
        return selection.startsWith("default") ? "default" : "custom"
    }

    const breakdownOptions = [
        {
            key: "name",
            label: "Events",
            disabled: false,
        },
        {
            key: "default",
            label: "System Properties",
            disabled: false,
        },
        {
            key: "custom",
            label: "Custom Properties",
            disabled: false,
        },
        {
            key: "appstore",
            label: "AppStore Connect",
            disabled: true,
        },
    ];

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
                        {title}
                    </Typography>

                    <List dense>
                        {breakdownOptions.map(option => (
                            <ListItem key={option.key} disablePadding sx={{ display: 'block' }}>
                                <ListItemButton
                                    selected={selection.startsWith(option.key)}
                                    onClick={() => {
                                        if (!option.disabled) {
                                            update(option.key);

                                            if (option.key === "name") {
                                                if (onSelection) {
                                                    onSelection();
                                                } else {
                                                    onClose();
                                                }
                                            }
                                        }
                                    }}
                                    disabled={option.disabled}
                                    sx={listItem}
                                >
                                    <ListItemText primary={option.label} />
                                </ListItemButton>
                            </ListItem>
                        ))}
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
                                {(selection.startsWith("default") ? object?.default : object?.custom)
                                    ?.slice()
                                    .sort((a: string, b: string) => a.localeCompare(b))
                                    .map((option: any) => (
                                        <ListItem key={option} disablePadding sx={{ display: 'block' }}>
                                            <ListItemButton
                                                selected={selection === prefix() + option}
                                                onClick={() => {
                                                    update(prefix() + option);

                                                    if (onSelection) {
                                                        onSelection();
                                                    } else {
                                                        onClose();
                                                    }
                                                }}
                                                sx={listItem}
                                            >
                                                <ListItemText primary={option} />
                                            </ListItemButton>
                                        </ListItem>
                                    ))}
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