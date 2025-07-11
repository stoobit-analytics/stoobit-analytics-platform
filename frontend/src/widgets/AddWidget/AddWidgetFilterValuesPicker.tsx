import { useEffect, useState } from 'react';
import { Box, Typography, Dialog, List, ListItem, ListItemText, ListItemButton, Collapse, Fade, Button, FormControl, InputLabel, MenuItem, Select, Stack } from '@mui/material';
import { useNavigate, useParams } from 'react-router';
import { authenticatedFetch } from '../../utils/authentication';
import { backendURL } from '../../utils/defaults';
import SATextField from '../../components/TextField';
import { Tag, Widget } from '../../models/Widget';

interface CenterSheetProps {
    title: string;

    open: boolean; onClose: () => void;
    width?: number | string;

    widget: Widget;
    setWidget: React.Dispatch<React.SetStateAction<Widget>>;

    filter: Tag,
    setFilter: React.Dispatch<React.SetStateAction<Tag>>;

    selection: string;
    update: (value: string) => void;

    defaultFilter?: Tag

    onSelection?: () => void;
}

export default function AddWidgetFilterValuesPicker({
    title,
    open, onClose,
    selection, update,
    widget, setWidget,
    defaultFilter,
    filter,
    setFilter,
    width = 500,
    onSelection,
    ...rest
}: CenterSheetProps) {
    const [values, setValues] = useState("");

    const navigate = useNavigate();
    const { projectid } = useParams();

    const [object, setObject] = useState<any>({});

    useEffect(() => {
        if (open) {
            if (defaultFilter) {
                setValues(defaultFilter.values.join(", "));
            } else {
                setValues("");
            }
        }
    }, [defaultFilter, open])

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

    function close() {
        if (selection === "default") {
            update("");
        }

        onClose();
    }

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

    return (
        <Dialog
            open={open}
            onClose={close}
            sx={{
                '& .MuiPaper-root': {
                    borderRadius: 3,
                    paddingTop: 0,
                    width: { width },
                    height: 350,
                    maxWidth: '90vw',
                    textAlign: 'center',
                    boxShadow: 0,
                },
            }}
            {...rest}
        >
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

                </Stack>

                <SATextField
                    helperText={"Enter each value separated by a comma."}
                    variant="filled"
                    label="Values"
                    value={{}}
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