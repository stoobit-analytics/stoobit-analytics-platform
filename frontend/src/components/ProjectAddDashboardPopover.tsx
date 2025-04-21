import React, { useEffect, useState } from 'react';
import { Popover, PopoverProps, Box, Stack, Typography, Button, CircularProgress } from '@mui/material';
import SATextField from './TextField';
import { useParams } from 'react-router';
import { authenticatedFetch } from '../utils/authentication';
import { backendURL } from '../utils/defaults';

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
    const [error, setError] = useState(false);
    const [loading, setLoading] = useState(false);
    const [title, setTitle] = useState("");
    const { projectid } = useParams();

    const [anchorPosition, setAnchorPosition] = useState({
        top: window.innerHeight / 2,
        left: window.innerWidth / 2,
    });

    useEffect(() => {
        const updatePosition = () => {
            setAnchorPosition({
                top: window.innerHeight / 2,
                left: window.innerWidth / 2,
            });
        };
        window.addEventListener('resize', updatePosition);
        return () => window.removeEventListener('resize', updatePosition);
    }, []);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        setError(false);

        const json = JSON.stringify({
            name: title,
            project_id: projectid,
            widgets: "[]"
        });

        authenticatedFetch(backendURL + `/createdashboard`, {
            method: "POST",
            body: json
        })
            .then((res) => {
                if (!res.ok) throw new Error("Failed to submit");
                return res.json();
            })
            .then(_ => {
                onClose();
                setLoading(false);
                setTitle("");
            })
            .catch(_ => {
                setLoading(false);
                setError(true);
            });
    }

    return (
        <Popover
            open={open}
            onClose={onClose}
            anchorReference="anchorPosition"
            anchorPosition={anchorPosition}
            anchorOrigin={{ vertical: 'center', horizontal: 'center' }}
            transformOrigin={{ vertical: 'center', horizontal: 'center' }}
            sx={{
                '& .MuiPaper-root': {
                    borderRadius: 3,
                    padding: 1,
                    paddingTop: 0,
                    width,
                    maxWidth: '90vw',
                    textAlign: 'center',
                    boxShadow: '0 2px 6px rgba(0, 0, 0, 0.1)',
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
        </Popover>
    );
}
