import { useEffect, useState } from "react";
import SATextField from "../../components/TextField";
import { Stack } from "@mui/material";
import { useNavigate, useParams } from "react-router";
import DialogDeleteProject from "../../components/DialogDeleteProject";
import {SAButton} from "../../components/buttons/SAButton";
import {Heading} from "../../components/text/Heading";
import {useDeleteDeleteprojectId, useGetProjectDataId} from "../../api/generated";
import LoadingOverlay from "../../components/LoadingOverlay";

const ProjectSettingsPage: React.FC = () => {
    const navigate = useNavigate();
    const { projectid } = useParams();

    const [dialog, setDialog] = useState(false);

    useEffect(() => {
        if (!projectid) {
            navigate("/error");
        }
    }, [projectid, navigate]);

    if (!projectid) return null

    const { data: project, isLoading } = useGetProjectDataId(projectid);
    const { mutate: deleteProfile, isPending: deleting, isError: err } = useDeleteDeleteprojectId({
        mutation: {
            onSuccess: () => {
                setDialog(false);
                navigate("/projects");
            },
        }
    });

    const handleDelete = () => {
        deleteProfile({ id: projectid });
    };

    return (
        <>
            { isLoading && <LoadingOverlay/> }

            <Heading title="Project Settings" subtitle="View project info and modify settings" />


            <Stack spacing={3} sx={{ margin: "auto" }}>
                <SATextField
                    value={ project?.name }
                    disabled
                    id="title"
                    label="Title"
                    variant="outlined"
                />

                <SATextField
                    value={ project?.apikey }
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
            }} handleSubmit={handleDelete} />
        </>
    );
}


export default ProjectSettingsPage;

