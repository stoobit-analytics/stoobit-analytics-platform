import { Outlet } from "react-router-dom";
import NewNavigationBar from "../components/navigation_bar/NewNavigationBar";
import {Box, useMediaQuery} from "@mui/material";
import Sidenav from "../components/navigation/Sidenav";
import {useMatch} from "react-router";
import {useAuth} from "../context/AuthContext";
import {useEffect, useState} from "react";
import theme from "../theme";
import {authenticatedFetch} from "../utils/authentication";
import {backendURL} from "../utils/defaults";
import {UserFields} from "../models/User";
import LoadingOverlay from "../components/LoadingOverlay";

export default function AppLayout() {

    const [loading, setLoading] = useState(true);
    const { setName } = useAuth();
    const [open, setOpen] = useState(false);
    const [user, setUser] = useState<Record<UserFields, string>>({
        name: "",
        email: "",
    });
    const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));

    const handleDrawerToggle = () => {
        setOpen(!open);
    };

    useEffect(() => {
        authenticatedFetch(backendURL + "/userdata")
            .then(r => {
                if (!r.ok) throw new Error("unauthenticated");
                return r.json();
            })
            .then(data => {
                setName(data.name);

                setUser({
                    name: data.name,
                    email: data.email,
                });

                setLoading(false);
            })
            .catch(() => {
                setName("");
            });
    }, []);

    const isProjectRoute = useMatch("/projects/:projectid/*");

    return (
        <>
            <Box sx={{ position: 'sticky', top: 0, zIndex: 1201 }}>
                <NewNavigationBar open={open} handleDrawerToggle={handleDrawerToggle} />
            </Box>

            <Box sx={{ display: 'flex' }}>

                { (isSmallScreen || isProjectRoute) && <Sidenav user={user} open={open} setOpen={setOpen} showProjectNav={!!isProjectRoute} /> }

                <Box component="main" sx={{ flexGrow: 1 }} >
                    <Outlet />
                </Box>
            </Box>

            {loading && <LoadingOverlay />}
        </>
    );
}
