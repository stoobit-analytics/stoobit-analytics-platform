import { Stack, Typography } from "@mui/material";
import NavigationBar from "../components/NavigationBar"
import { useParams } from "react-router";

const ProjectEventsPage: React.FC = () => {
    const { projectid } = useParams();

    return (<div>
        <NavigationBar />
        <Stack
            direction="column"
            alignItems="center"
            justifyContent="center"
            spacing={2}
            sx={{ paddingTop: 15 }}
        >
             <Typography>Events for Project with ID: {projectid}</Typography>
        </Stack>
    </div>);
}

export default ProjectEventsPage;