import { Outlet } from "react-router-dom";
import React from "react";
import {Box} from "@mui/material";

function ProjectLayout() {

    return (
        <>
            <Box style={{marginTop: '40px', marginLeft: '40px', marginRight: '40px'}}>
                <Outlet />
            </Box>
        </>
    );
}

export default ProjectLayout;