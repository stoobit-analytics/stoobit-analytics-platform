import { useNavigate, useParams } from "react-router";
import Sidebar from "../components/ProjectsSidebar";
import { Box, Button, Stack } from "@mui/material";
import DashboardUndefinedPage from "./DashboardUndefinedPage";
import { DashboardPage } from "./DashboardPage";
import { useEffect, useState } from "react";
import LoadingOverlay from "../components/LoadingOverlay";
import { UserFields } from "../models/User";
import { authenticatedFetch } from "../utils/authentication";
import { backendURL } from "../utils/defaults";
import { MenuRounded } from "@mui/icons-material";

const ProjectPage: React.FC = () => {
    const { projectid, dashboardid } = useParams();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState<Record<UserFields, string>>({
        name: "",
        email: "",
    });
    const [open, setOpen] = useState(false);


    const displayValue = !open ? 'flex' : 'none';

    useEffect(() => {
        setLoading(true);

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

                setLoading(false);
            })
            .catch(error => {
                if (error.message === "unauthorized") {
                    navigate("/signin");
                }
            });
    }, [projectid]);

    return (
        <>
            <Box sx={{ display: 'flex' }}>

                <Sidebar user={user} open={open} setOpen={setOpen} />
                <Box
                    component="main"
                    sx={(_) => ({
                        flexGrow: 1,
                        overflow: 'auto',
                    })}
                >
                    <Button

                        variant="text"
                        onClick={() => setOpen(true)}
                        sx={{ mt: 2, color: 'white', display: { xs: displayValue, sm: 'none' } }}
                    >
                        <MenuRounded fontSize="large" />
                    </Button>
                    {dashboardid === undefined ? <DashboardUndefinedPage /> : <DashboardPage />}
                </Box>
            </Box>
            {loading && <LoadingOverlay />}
        </>
    );
}

export default ProjectPage;