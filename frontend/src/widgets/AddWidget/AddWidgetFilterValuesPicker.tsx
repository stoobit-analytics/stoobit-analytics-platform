import { useEffect, useState } from 'react';
import { Box, Typography, Dialog, Button, Stack, Autocomplete, TextField } from '@mui/material';
import SATextField from '../../components/TextField';
import { Tag, Widget } from '../../models/Widget';
import { authenticatedFetch } from '../../utils/authentication';
import { backendURL } from '../../utils/defaults';
import { useNavigate, useParams } from 'react-router';

interface CenterSheetProps {
    open: boolean;

    onClose: () => void;
    onBack: () => void;

    setWidget: React.Dispatch<React.SetStateAction<Widget>>;

    filter: Tag,
    setFilter: React.Dispatch<React.SetStateAction<Tag>>;
    defaultFilter?: Tag
}

export default function AddWidgetFilterValuesPicker({
    open,
    onClose,
    onBack,
    setWidget,
    defaultFilter,
    filter,
    setFilter,
    ...rest
}: CenterSheetProps) {
    const navigate = useNavigate();
    const { projectid } = useParams();

    const [values, setValues] = useState<string[]>([]);

    useEffect(() => {
        setValues([]);

        authenticatedFetch(backendURL + `/metrics/values/${projectid}/${filter.key}`, {
            method: "POST",
        })
            .then(json => {
                if (json.status === 401) navigate("/signin");
                return json.json();
            })
            .then((result) => {
                if (Array.isArray(result)) {
                    const sorted = [...result].sort();
                    setValues(sorted);
                }
            })
            .catch(() => {
                onClose();
            });
    }, [open])

    function removeType(value: string) {
        if (filter.key.startsWith("default")) {
            return filter.key.replace("default", "");
        } else if (filter.key.startsWith("custom")) {
            return filter.key.replace("custom", "");
        } else {
            return value;
        }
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
            onClose={() => {
                onClose();
            }}
            sx={{
                '& .MuiPaper-root': {
                    display: 'flex',
                    flexDirection: 'column',
                    borderRadius: 3,
                    paddingTop: 0,
                    width: 530,
                    height: 350,
                    maxWidth: '90vw',
                    textAlign: 'center',
                    boxShadow: 0,
                    maxHeight: 293
                },
            }}
            {...rest}
        >
            <form onSubmit={handleSubmit} onAbort={onClose}>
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
                        variant="h6"
                        gutterBottom
                        paddingLeft={0.9}
                        paddingTop={0.4}
                        align="left"
                    >
                        Filter by {filter.key === "name" ? "Events" : removeType(filter.key)}
                    </Typography>

                    <Stack direction="row" alignItems="center" spacing={2}>

                    </Stack>

                    <Autocomplete
                        multiple
                        freeSolo
                        options={values}
                        value={filter.values}
                        onChange={(_, values) => {
                            setFilter(prev => ({
                                ...prev, values: values,
                            }));
                        }}
                        slotProps={{
                            paper: {
                                sx: {
                                    boxShadow: '0 2px 6px rgba(0, 0, 0, 0.1)',
                                    borderRadius: 2,
                                    mt: 0.5,
                                },
                            },
                        }}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                helperText={"Press Enter after each value."}
                                label="Values"
                                sx={{
                                    "& .MuiOutlinedInput-root": {
                                        borderRadius: 2.4
                                    }
                                }}
                            />
                        )}
                    />

                    <Box flexGrow={1} />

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

                                    onClose();
                                } else {
                                    onBack();
                                    setFilter(prev => ({
                                        ...prev, values: [],
                                    }));
                                }
                            }}
                            sx={{
                                height: 45,
                                borderRadius: 2.4,
                            }}
                        >
                            {defaultFilter ? "Delete" : "Back"}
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
                            {defaultFilter ? "Done" : "Add"}
                        </Button>
                    </Stack>
                </Stack>
            </form>
        </Dialog>

    );
}