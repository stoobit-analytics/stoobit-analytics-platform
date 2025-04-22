import { Typography } from "@mui/material";
import { useParams } from "react-router";

const ProjectEventsPage: React.FC = () => {
    const { projectid } = useParams();
    return <center>
        <Typography>ID: {projectid}</Typography>
    </center>
}

export default ProjectEventsPage;