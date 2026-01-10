import { useEffect, useState } from "react";
import SATextField from "../../components/TextField";
import { backendURL } from "../../utils/defaults";
import { authenticatedFetch } from "../../utils/authentication";
import { Stack } from "@mui/material";
import { useNavigate, useParams } from "react-router";
import DialogDeleteProject from "../../components/DialogDeleteProject";
import {SAButton} from "../../components/buttons/SAButton";
import {Heading} from "../../components/text/Heading";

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
            <Heading title="Project Settings" subtitle="View project info and modify settings" />


            <Stack spacing={3} sx={{ margin: "auto" }}>
                <SATextField
                    value={ name }
                    disabled
                    id="title"
                    label="Title"
                    variant="outlined"
                />

                <SATextField
                    value={ apiKey }
                    disabled
                    id="apikey"
                    label="API Key"
                    variant="outlined"
                />

                <SAButton
                    variant="contained"
                    color="error"
                    onClick={() => setDialog(true)}
                    sx={{ px: 5, width: "100%" }}
                >
                    Delete Project
                </SAButton>
            </Stack>



            <DialogDeleteProject error={err} deleting={deleting} open={dialog} onClose={() => {
                setDialog(false);
                setDeleting(false);
                setErr(false);
            }} handleSubmit={handleDelete} />
        </>
    );
}


export default ProjectSettingsPage;

