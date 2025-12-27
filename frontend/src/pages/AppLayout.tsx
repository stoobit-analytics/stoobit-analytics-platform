import {Outlet, useLocation} from "react-router-dom";
import NewNavigationBar from "../components/navigation_bar/NewNavigationBar";
import {Box, useMediaQuery} from "@mui/material";
import Sidenav from "../components/navigation/Sidenav";
import {useMatch} from "react-router";
import {useAuth} from "../context/AuthContext";
import {useEffect, useState} from "react";
import theme from "../theme";
import LoadingOverlay from "../components/LoadingOverlay";

export default function AppLayout() {

    const { user, loading } = useAuth();
    const location = useLocation();
    const [sidenavOpen, setSidenavOpen] = useState(false);
    const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
    const isProjectRoute = useMatch("/projects/:projectid/*");

    const handleDrawerToggle = () => {
        setSidenavOpen(!sidenavOpen);
    };

    useEffect(() => {
        setSidenavOpen(false);
    }, [location.pathname]);

    return (
        <>
            <Box sx={{ position: 'sticky', top: 0, zIndex: 1201 }}>
                <NewNavigationBar open={sidenavOpen} handleDrawerToggle={handleDrawerToggle} />
            </Box>

            <Box sx={{ display: 'flex' }}>

                { (isSmallScreen || isProjectRoute) && <Sidenav user={user} open={sidenavOpen} setOpen={setSidenavOpen} showProjectNav={!!isProjectRoute} /> }

                <Box component="main" sx={{ flexGrow: 1, py: 6, display: 'flex', justifyContent: 'center' }}>
                    <Box sx={{ width: '100%', maxWidth: 1200, px: 2 }}>
                        <Outlet />
                    </Box>
                </Box>
            </Box>

            {loading && <LoadingOverlay />}
        </>
    );
}
