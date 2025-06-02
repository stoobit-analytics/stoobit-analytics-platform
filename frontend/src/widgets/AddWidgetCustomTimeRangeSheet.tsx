import React, { useState } from 'react';
import { Box, Stack, Typography, Button, Dialog, FormControl, InputLabel, MenuItem, Select, dividerClasses, listClasses, paperClasses } from '@mui/material';
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs, { Dayjs } from 'dayjs';
import { CalendarMonthRounded, CalendarTodayRounded } from '@mui/icons-material';

interface CenterSheetProps {
    open: boolean;
    onClose: () => void;
    width?: number | string;
    onSubmit: (from: Dayjs, to: Dayjs) => void;

}

export default function AddWidgetCustomTimeRangeSheet({
    open, onClose,
    onSubmit,
    width = 500, ...rest
}: CenterSheetProps) {

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        onSubmit(fromValue !== null ? fromValue : dayjs(), toValue !== null ? toValue : dayjs());
        onClose();
    };
    const [fromValue, setFromValue] = useState<Dayjs | null>(dayjs());

    const [toValue, setToValue] = useState<Dayjs | null>(dayjs());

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
                        Select Date Range                    </Typography>

                    <Stack direction="row" alignItems="center" spacing={2}>
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DatePicker label="From"
                                value={fromValue}
                                onChange={(v) => setFromValue(v)}
                                maxDate={toValue !== null ? toValue : dayjs()}
                                slots={{
                                    openPickerIcon: CalendarTodayRounded,
                                }}
                                slotProps={{
                                    textField: {
                                        InputProps: {
                                            sx: { borderRadius: 2.4 },
                                        },
                                    },
                                      popper: {
                                        sx: {
                                            [`& .${listClasses.root}`]: {
                                                padding: '4px',
                                            },
                                            [`& .${paperClasses.root}`]: {
                                                padding: 0,
                                            },
                                            [`& .${dividerClasses.root}`]: {
                                                margin: '4px -4px',
                                            },
                                            '& .MuiPaper-root': {
                                                boxShadow: '0 2px 6px rgba(0, 0, 0, 0.1)',
                                                borderRadius: 2,
                                                mt: 0.5,
                                            },
                                        },
                                    },
                                }}
                            />
                            <DatePicker label="To"
                                value={toValue}
                                onChange={(v) => setToValue(v)}
                                minDate={fromValue !== null ? fromValue : dayjs()}
                                slots={{
                                    openPickerIcon: CalendarTodayRounded,
                                }}
                                slotProps={{
                                    textField: {
                                        InputProps: {
                                            sx: { borderRadius: 2.4 },
                                        },
                                    },
                                    popper: {
                                        sx: {
                                            [`& .${listClasses.root}`]: {
                                                padding: '4px',
                                            },
                                            [`& .${paperClasses.root}`]: {
                                                padding: 0,
                                            },
                                            [`& .${dividerClasses.root}`]: {
                                                margin: '4px -4px',
                                            },
                                            '& .MuiPaper-root': {
                                                boxShadow: '0 2px 6px rgba(0, 0, 0, 0.1)',
                                                borderRadius: 2,
                                                mt: 0.5,
                                            },
                                        },
                                    },
                                }}
                            />
                        </LocalizationProvider>
                    </Stack>

                    <Stack direction="row" alignItems="center" paddingTop="27px" height="45px">
                        <Button
                            variant="outlined"
                            color={"primary"}
                            disableElevation
                            onClick={() => {
                                onClose();
                            }}
                            sx={{
                                height: 45,
                                borderRadius: 2.4,
                            }}
                        >
                            Cancel
                        </Button>

                        <Box flexGrow={1} />
                        <Button
                            variant={"outlined"}
                            disableElevation
                            disabled={false}
                            type="submit"
                            sx={{
                                height: 45,
                                width: 130,
                                borderRadius: 2.4,
                            }}
                        >
                            Submit
                        </Button>
                    </Stack>
                </Stack>
            </form>
        </Dialog>
    );
}
