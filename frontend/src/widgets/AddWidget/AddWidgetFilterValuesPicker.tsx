import { useEffect, useState } from 'react';
import { Box, Typography, Dialog, Button, Stack } from '@mui/material';
import SATextField from '../../components/TextField';
import { Tag, Widget } from '../../models/Widget';

interface CenterSheetProps {
    title: string;
    open: boolean;

    onClose: () => void;
    onBack: () => void;

    setWidget: React.Dispatch<React.SetStateAction<Widget>>;

    filter: Tag,
    setFilter: React.Dispatch<React.SetStateAction<Tag>>;
    defaultFilter?: Tag

    selection: string;
    update: (value: string) => void;
}

export default function AddWidgetFilterValuesPicker({
    title,
    open,
    onClose,
    onBack,
    selection,
    update,
    setWidget,
    defaultFilter,
    filter,
    setFilter,
    ...rest
}: CenterSheetProps) {
    const [values, setValues] = useState("");

    useEffect(() => {
        if (open) {
            if (defaultFilter) {
                setValues(defaultFilter.values.join(", "));
            } else {
                setValues("");
            }
        }
    }, [defaultFilter, open])

    function close() {
        if (selection === "default") {
            update("");
        }

        onClose();
    }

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
            onClose={close}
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
                        variant="h6"
                        gutterBottom
                        paddingLeft={0.9}
                        paddingTop={0.4}
                        align="left"
                    >
                        Filter by {removeType(filter.key)}
                    </Typography>

                    <Stack direction="row" alignItems="center" spacing={2}>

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