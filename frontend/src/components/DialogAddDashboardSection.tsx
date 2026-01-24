import React, { useState } from 'react';
import { Box, Stack, Typography, CircularProgress, Dialog } from '@mui/material';
import SATextField from './TextField';
import {
    useAddDashboardSection,
} from "../api/generated";
import {SAButton} from "./buttons/SAButton";

interface AddDashboardSectionSheetProps {
    open: boolean;
    onClose: () => void;
    onSuccess: () => void;
    width?: number | string;
    dashboardUrlId: string;
}

export default function AddDashboardSectionSheet({
                                              open,
                                              onClose,
                                              onSuccess,
                                              width = 500,
    dashboardUrlId,
                                              ...rest
                                          }: AddDashboardSectionSheetProps) {

    const [title, setTitle] = useState("");

    const { mutate: createDashboardSection, isPending: loading, isError: error } = useAddDashboardSection({
        mutation: {
            onSuccess: (data) => {
                onClose();
                setTitle("");
                onSuccess();
            }
        }
    });

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {

        e.preventDefault();

        createDashboardSection({
            dashboardUrlId: dashboardUrlId,
            data: {
                title: title,
            }
        });
    }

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
                    sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignSelf: 'center',
                        justifyContent: 'flex-start',
                        padding: (theme) => theme.spacing(4),
                        paddingTop: (theme) => theme.spacing(3),
                        gap: (theme) => theme.spacing(3),
                    }}
                >
                    <Typography
                        align="center"
                        variant="h6"
                        component="h1"
                        fontWeight={600}
                        sx={{ margin: 1 }}
                    >
                        Add Dashboard Section
                    </Typography>

                    <SATextField
                        id="title"
                        inputRef={input => input && input.focus()}
                        error={error}
                        helperText={error ? "Failed to create dashboard. Please try again." : ""}
                        disabled={loading}
                        label="Title"
                        variant="outlined"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />

                    <Stack direction="row" alignItems="center" paddingTop="15px" height="45px">
                        <SAButton
                            disabled={loading}
                            variant="outlined"
                            onClick={() => {
                                onClose();
                                setTitle("");
                            }}
                        >
                            Cancel
                        </SAButton>

                        <Box flexGrow={1} />

                        {loading ? (
                            <div style={{ width: 130 }}>
                                <CircularProgress sx={{ height: 45 }} />
                            </div>
                        ) : (
                            <SAButton
                                variant="contained"
                                disabled={!title}
                                type="submit"
                            >
                                Create
                            </SAButton>
                        )}
                    </Stack>
                </Stack>
            </form>
        </Dialog>
    );
}
