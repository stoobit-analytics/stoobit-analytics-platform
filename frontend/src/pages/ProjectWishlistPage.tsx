import NavigationBar from "../components/NavigationBar";
import { useNavigate, useParams } from "react-router";

import { Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Box, Collapse, Button, Typography, Grid, Paper } from "@mui/material";
import { ChevronRightRounded } from "@mui/icons-material";
import { useEffect, useState } from "react";
import { authenticatedFetch } from "../utils/authentication";
import { backendURL } from "../utils/defaults";
import { formatDate } from "../utils/dateformatter";
import { Event } from "../models/Event";

import React from "react";
import PropsGrid from "../components/PropsGrid";
import NoEventsPlaceholder from "../components/NoEventsPlaceholder";
import LoadingOverlay from "../components/LoadingOverlay";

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
