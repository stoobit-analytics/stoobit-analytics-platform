import { Outlet } from "react-router-dom";
import NewNavigationBar from "../components/navigation_bar/NewNavigationBar";
import {Box} from "@mui/material";

export default function AppLayout() {
    return (
        <>
            <Box sx={{ position: 'sticky', top: 0, zIndex: 1201 }}>
                <NewNavigationBar />
            </Box>
            <main>
                <Outlet />
            </main>
        </>
    );
}
