import { Outlet, useNavigate, useParams } from "react-router-dom";
import Sidebar from "../../components/ProjectsSidebar";
import React, {useEffect, useState} from "react";
import {UserFields} from "../../models/User";
import {authenticatedFetch} from "../../utils/authentication";
import {backendURL} from "../../utils/defaults";
import LoadingOverlay from "../../components/LoadingOverlay";
import {Box, Button} from "@mui/material";
import { MenuRounded } from "@mui/icons-material";

function ProjectLayout() {

    const { projectid } = useParams();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState<Record<UserFields, string>>({
        name: "",
        email: "",
    });
    const [open, setOpen] = useState(false);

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
                    sx={{
                        flexGrow: 1,
                        overflow: 'auto',
                    }}
                >
                    {/* Mobile Menü-Button */}
                    <Button
                        variant="text"
                        onClick={() => setOpen(true)}
                        sx={{
                            mt: 2,
                            ml: 2,
                            color: 'white',
                            display: { xs: 'flex', sm: 'none' },
                        }}
                    >
                        <MenuRounded fontSize="large" />
                    </Button>

                    {/* Seiteninhalt */}
                    <Box style={{paddingTop: '40px', paddingLeft: '40px', paddingRight: '40px'}}>
                        <Outlet />
                    </Box>
                </Box>
            </Box>

            {loading && <LoadingOverlay />}
        </>
    );
}

export default ProjectLayout;