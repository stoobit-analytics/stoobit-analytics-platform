import { useNavigate, useParams } from "react-router";
import Sidebar from "../components/ProjectsSidebar";
import { alpha, Box, Stack, Typography } from "@mui/material";
import DashboardUndefinedPage from "./DashboardUndefinedPage";
import DashboardPage from "./DashboardPage";
import { useState } from "react";

const ProjectPage: React.FC = () => {
    const { dashboardid } = useParams();
    const [loading, setLoading] = useState(false);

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
               {dashboardid === undefined ? <DashboardUndefinedPage /> : <DashboardPage />}
            </Stack>
        </Box>
    </Box>
}

export default ProjectPage;