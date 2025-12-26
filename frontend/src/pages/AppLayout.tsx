import { Outlet } from "react-router-dom";
import NewNavigationBar from "../components/navigation_bar/NewNavigationBar";
import {Box, useMediaQuery} from "@mui/material";
import Sidenav from "../components/navigation/Sidenav";
import {useMatch} from "react-router";
import {useAuth} from "../context/AuthContext";
import {useState} from "react";
import theme from "../theme";
import LoadingOverlay from "../components/LoadingOverlay";

export default function AppLayout() {

    const { user, loading } = useAuth();
    const [open, setOpen] = useState(false);
    const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
    const isProjectRoute = useMatch("/projects/:projectid/*");

    const handleDrawerToggle = () => {
        setOpen(!open);
    };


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
