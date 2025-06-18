import React from "react";
import NavigationBar from "../components/NavigationBar";

import { Stack, Typography } from "@mui/material";

const ProjectWishlistPage: React.FC = () => {
    return (
        <div>
            <NavigationBar />
            <Stack
                direction="column"
                alignItems="center"
                justifyContent="center"
                spacing={3}
                sx={{ paddingTop: 15 }}
            >
                <Typography>Wishlist Page</Typography>
            </Stack>
        </div>
    );
};

export default ProjectWishlistPage;
