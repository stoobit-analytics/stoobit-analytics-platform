import React, { useState } from 'react';
import { Box, Stack, Typography, Button, CircularProgress, Dialog } from '@mui/material';
import SATextField from './TextField';
import { useNavigate, useParams } from 'react-router';
import { authenticatedFetch } from '../utils/authentication';
import { backendURL } from '../utils/defaults';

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

    const [error, setError] = useState(false);
    const [loading, setLoading] = useState(false);
    const [title, setTitle] = useState("");
    const { projectid } = useParams();

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        setError(false);

        const json = JSON.stringify({
            name: title,
            project_id: projectid
        });

        authenticatedFetch(backendURL + `/createdashboard`, {
            method: "POST",
            body: json
        })
            .then((res) => {
                if (!res.ok) throw new Error("Failed to submit");
                return res.json();
            })
            .then(json => {
                onClose();
                setLoading(false);
                setError(false);
                setTitle("");

                onSuccess();
                navigate(`/projects/${projectid}/${json.id}?title=${title}`)
            })
            .catch(_ => {
                setLoading(false);
                setError(true);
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
                        <Button
                            disabled={loading}
                            variant="outlined"
                            disableElevation
                            onClick={() => {
                                onClose();
                                setLoading(false);
                                setError(false);
                                setTitle("");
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
