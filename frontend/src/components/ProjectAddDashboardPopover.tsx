import React from 'react';
import { Popover, PopoverProps, Box, Stack, Typography, Button } from '@mui/material';
import SATextField from './TextField';

interface CenterSheetProps extends Omit<PopoverProps, 'anchorReference' | 'anchorPosition'> {
    open: boolean;
    onClose: () => void;
    width?: number | string;
}

export default function AddDashboardSheet({
    open,
    onClose,
    width = 500,
    ...rest
}: CenterSheetProps) {
    return (
        <Popover
            open={open}
            onClose={onClose}
            anchorReference="anchorPosition"
            anchorPosition={{ top: window.innerHeight / 2, left: window.innerWidth / 2 }}
            anchorOrigin={{ vertical: 'center', horizontal: 'center' }}
            transformOrigin={{ vertical: 'center', horizontal: 'center' }}
            sx={{
                '& .MuiPaper-root': {
                    borderRadius: 3,
                    padding: 1,
                    width,
                    maxWidth: '90vw',
                    textAlign: 'center',
                    boxShadow: '0 2px 6px rgba(0, 0, 0, 0.1)',
                },
            }}
            {...rest}
        >
            <Stack
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignSelf: 'center',
                    justifyContent: 'flex-start',
                    padding: (theme) => theme.spacing(4),
                    gap: (theme) => theme.spacing(3),
                }}
            >
                <Typography align="center"
                    variant="h6"
                    component="h1"
                    fontWeight={600}
                    sx={{ margin: 1 }}>
                    Add Dashboard
                </Typography>

                <SATextField
                    id="title"
                    label="Title"
                    variant="outlined"
                    value={""}
                    onChange={(e) => {

                    }}
                />

                <Stack direction="row" alignItems="center" paddingTop="15px" height="45px">
                    <Button
                        variant="outlined"
                        disableElevation
                        onClick={ onClose }
                        sx={{
                            height: 45,
                            borderRadius: 2.4,
                        }}
                    >
                        Cancel
                    </Button>

                    <Box flexGrow={1} />


                    <Button
                        variant="contained"
                        disableElevation
                        disabled={false}
                        type="submit"
                        sx={{
                            height: 45,
                            borderRadius: 2.4,
                            px: 4
                        }}
                    >
                       Create
                    </Button>
                </Stack>

            </Stack>
        </Popover>
    );
}