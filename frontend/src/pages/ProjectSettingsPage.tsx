import { useEffect, useState } from "react";
import SATextField from "../components/TextField";
import { backendURL } from "../utils/defaults";
import { authenticatedFetch } from "../utils/authentication";
import { Box, Button, Card, Stack, Typography } from "@mui/material";
import { useNavigate, useParams } from "react-router";
import NavigationBar from "../components/NavigationBar";
import DialogDeleteProject from "../components/DialogDeleteProject";
import {Project } from "../models/Project";

const ProjectSettingsPage: React.FC = () => {
    const navigate = useNavigate();
    const { projectid } = useParams();

    const [dialog, setDialog] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [err, setErr] = useState(false);

    const [name, setName] = useState("");
    const [apiKey, setAPIKey] = useState("");

    useEffect(() => {
        authenticatedFetch(backendURL + `/project/data/${projectid}`)
            .then(response => {
                if (response.status === 401) {
                    throw new Error("unauthorized");
                }
                return response.json();
            })
            .then(data => {
                setName(data.name);
                setAPIKey(data.apikey);
            })
            .catch(_ => {
                navigate("/signin");
            });
    }, []);

    const handleDelete = () => {
        setDeleting(true);
        authenticatedFetch(backendURL + `/deleteproject/${projectid}`,
            {
                method: "DELETE",
                credentials: 'include'
            }
        )
            .then(response => {
                if (response.ok) {
                    setDialog(false);
                    setDeleting(false);
                    navigate("/projects");
                } else {
                    setErr(true);
                    setDeleting(false);
                    console.log("err");
                }
            })
    };

    return (
        <>
            <NavigationBar />
            <Card
            style={{ paddingTop: 130 }}
                sx={(theme) => ({
                    display: 'flex',
                    flexDirection: 'column',
                    alignSelf: 'center',
                    justifyContent: 'block',
                    padding: theme.spacing(4),
                    gap: theme.spacing(3),
                    margin: 'auto',
                    [theme.breakpoints.up('xs')]: {
                        maxWidth: '100%',
                    },
                    [theme.breakpoints.up('sm')]: {
                        maxWidth: '450px',
                    },
                    boxShadow: 0
                })}
            >
                <Typography align="center"
                    variant="h4"
                    component="h1"
                    fontWeight={600}
                    sx={{ margin: 1 }}>
                    Project Settings
                </Typography>

                <SATextField
                    value={ name }
                    disabled={true}
                    id="title"
                    label="Title"
                    variant="outlined"
                />

                <SATextField
                    value={ apiKey }
                    disabled={true}
                    id="apikey"
                    label="API Key"
                    variant="outlined"
                />

                <Stack direction="row" alignItems="center" paddingTop="15px" height="45px">
                    <Box flexGrow={1} />

                    <Button
                        onClick={() => setDialog(true)}
                        variant="contained"
                        disableElevation
                        color="error"
                        sx={{
                            height: 45,
                            borderRadius: 2.4,
                            px: 5,
                        }}
                    >
                        Delete Project
                    </Button>

                    <Box flexGrow={1} />
                </Stack>
            </Card >
            <DialogDeleteProject error={err} deleting={deleting} open={dialog} onClose={() => {
                setDialog(false);
                setDeleting(false);
                setErr(false);
            }} handleSubmit={handleDelete} />
        </>
    );
}


export default ProjectSettingsPage;

