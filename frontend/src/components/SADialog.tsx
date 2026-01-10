import React from "react";
import {
    Box,
    Button,
    CircularProgress,
    Dialog,
    Stack,
    Typography
} from "@mui/material";

type SADialogProps = {
    open: boolean;
    title: string;
    onClose: () => void;
    onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;

    actionLabel: string;
    actionDisabled?: boolean;
    loading?: boolean;

    width?: number | string;
    children: React.ReactNode;
};

export function SADialog({
                             open,
                             title,
                             onClose,
                             onSubmit,
                             actionLabel,
                             actionDisabled = false,
                             loading = false,
                             width = 420,
                             children,
                         }: SADialogProps) {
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
        >

            <form onSubmit={onSubmit}>
                <Stack
                    sx={{
                        padding: 4,
                        paddingTop: 3,
                        gap: 3,
                    }}
                >
                    <Typography
                        align="center"
                        variant="h6"
                        component="h1"
                        fontWeight={600}
                        sx={{ margin: 1 }}
                    >
                        {title}
                    </Typography>

                    {children}

                    <Stack direction="row" alignItems="center" height={45}>
                        <Button
                            variant="outlined"
                            onClick={onClose}
                            disabled={loading}
                            sx={{ height: 45, minWidth: 130, borderRadius: 2.4 }}
                        >
                            Cancel
                        </Button>

                        <Box flexGrow={1} />

                        {loading ? (
                            <CircularProgress size={32} />
                        ) : (
                            <Button
                                type="submit"
                                variant="contained"
                                disableElevation
                                disabled={actionDisabled}
                                sx={{
                                    height: 45,
                                    minWidth: 130,
                                    borderRadius: 2.4,
                                }}
                            >
                                {actionLabel}
                            </Button>
                        )}
                    </Stack>
                </Stack>
            </form>
        </Dialog>
    );
}
