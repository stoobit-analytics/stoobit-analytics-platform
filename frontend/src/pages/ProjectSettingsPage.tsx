import { Typography } from "@mui/material";
import { useParams } from "react-router";
import NavigationBar from "../components/NavigationBar";

const ProjectSettingsPage: React.FC = () => {
    const { projectid } = useParams();
    return (
        <NavigationBar />
      );
}

export default ProjectSettingsPage;