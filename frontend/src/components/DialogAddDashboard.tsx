import React, {useEffect, useRef, useState} from 'react';
import { Box, Stack, Typography, Button, CircularProgress, Dialog } from '@mui/material';
import SATextField from './TextField';
import { useNavigate, useParams } from 'react-router';
import {usePostCreatedashboard} from "../api/generated";

interface CenterSheetProps {
    open: boolean;
    onClose: () => void;
    onSuccess: () => void;
    width?: number | string;
}

export default function AddDashboardSheet({
    open,
    onClose,
    onSuccess,
    width = 500,
    ...rest
}: CenterSheetProps) {
    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [subtitle, setSubtitle] = useState("");
    const { projectid } = useParams();

    const { mutate: createDashboard, isPending: loading, isError: error } = usePostCreatedashboard({
        mutation: {
            onSuccess: (data) => {
                onClose();
                setTitle("");

                onSuccess();
                navigate(`/projects/${projectid}/${data.urlId}`)
            }
        }
    });

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        if (!projectid) return;

        e.preventDefault();

        createDashboard({
            data: {
                title: title,
                subtitle: subtitle,
                projectId: projectid,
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
                        Add Dashboard
                    </Typography>

                    <SATextField
                        id="title"
                        error={error}
                        helperText={error ? "Failed to create dashboard. Please try again." : ""}
                        disabled={loading}
                        label="Title"
                        variant="outlined"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />

                    <SATextField
                        id="subtitle"
                        error={error}
                        helperText={error ? "Failed to create dashboard. Please try again." : ""}
                        disabled={loading}
                        label="Subtitle"
                        variant="outlined"
                        value={subtitle}
                        onChange={(e) => setSubtitle(e.target.value)}
                    />

                    <Stack direction="row" alignItems="center" paddingTop="15px" height="45px">
                        <Button
                            disabled={loading}
                            variant="outlined"
                            disableElevation
                            onClick={() => {
                                onClose();
                                setTitle("");
                                setSubtitle("");
                            }}
                            sx={{
                                height: 45,
                                borderRadius: 2.4,
                            }}
                        >
                            Cancel
                        </Button>

                        <Box flexGrow={1} />

                        {loading ? (
                            <div style={{ width: 130 }}>
                                <CircularProgress sx={{ height: 45 }} />
                            </div>
                        ) : (
                            <Button
                                variant="contained"
                                disableElevation
                                disabled={!title}
                                type="submit"
                                sx={{
                                    height: 45,
                                    width: 130,
                                    borderRadius: 2.4,
                                }}
                            >
                                Create
                            </Button>
                        )}
                    </Stack>
                </Stack>
            </form>
        </Dialog>
    );
}
