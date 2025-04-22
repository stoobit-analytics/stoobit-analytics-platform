import { useNavigate, useParams } from "react-router";
import Sidebar from "../components/ProjectsSidebar";
import { alpha, Box, Stack, Typography } from "@mui/material";

const ProjectPage: React.FC = () => {
    const { projectid, dashboardid } = useParams();

    return <Box sx={{ display: 'flex' }}>
        <Sidebar />
        <Box
            component="main"
            sx={(_) => ({
                flexGrow: 1,
                overflow: 'auto',
            })}
        >
            <Stack
                spacing={2}
                sx={{
                    alignItems: 'center',
                    mx: 3,
                    pb: 5,
                    mt: { xs: 8, md: 0 },
                }}
            >
                <Typography>Project ID: {projectid}</Typography>
                <Typography>Dashboard ID: {dashboardid}</Typography>
            </Stack>
        </Box>
    </Box>
}

export default ProjectPage;