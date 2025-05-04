import { useNavigate, useParams } from "react-router";
import Sidebar from "../components/ProjectsSidebar";
import { Box, Stack } from "@mui/material";
import DashboardUndefinedPage from "./DashboardUndefinedPage";
import DashboardPage from "./DashboardPage";
import { useEffect, useState } from "react";
import LoadingOverlay from "../components/LoadingOverlay";
import { UserFields } from "../models/User";
import { authenticatedFetch } from "../utils/authentication";
import { backendURL } from "../utils/defaults";

const ProjectPage: React.FC = () => {
    const { dashboardid } = useParams();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState<Record<UserFields, string>>({
        name: "",
        email: "",
    });

    useEffect(() => {
        authenticatedFetch(backendURL + "/userdata")
            .then(response => {
                if (response.status === 401) {
                    throw new Error("unauthorized");
                }
                return response.json();
            })
            .then(data => {
                setUser({
                    name: data.name,
                    email: data.email,
                });

                setTimeout(() => {
                    setLoading(false);
                }, 3000);
            })
            .catch(error => {
                if (error.message === "unauthorized") {
                    navigate("/signin");
                }
            });
    }, []);

    return (
        <>
            <Box sx={{ display: 'flex' }}>
                <Sidebar user={user} />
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
            {loading && <LoadingOverlay />}
        </>
    );
}

export default ProjectPage;