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
    const navigate = useNavigate();
    const { projectid } = useParams();

    const [expandedRow, setExpandedRow] = useState<number | null>(null);
    const handleRowClick = (rowIndex: number) => {
        setExpandedRow(expandedRow === rowIndex ? null : rowIndex);
    };

    const [loading, setLoading] = useState(true);
    const [events, setEvents] = useState<Event[]>([]);
    const [loadMoreEnabled, setLoadMoreEnabled] = useState(true);


const loadMore = () => {
    console.log("TEst");
    authenticatedFetch(backendURL + `/events/${projectid}/`+events.length)
            .then(response => {
                if (response.status === 401) {
                    throw new Error("unauthorized");
                }
                return response.json();
            })
            .then(data => {
                if(data != null) {
                var temp = events;
                temp = temp.concat(data);
                setEvents(temp);
                } else {
                    setLoadMoreEnabled(false);
                }    
                setLoading(false);
            })
            .catch(_ => {
                navigate("/signin");
            });
};
    useEffect(() => {
        loadMore();
    }, []);

    return (
        <div>
            <NavigationBar />
            {loading && <LoadingOverlay />}
            {events ? <Stack
                direction="column"
                alignItems="center"
                justifyContent="center"
                spacing={3}
                sx={{ paddingTop: 15 }}
            >
                <Typography>Hello, World</Typography>
            </Stack> : <NoEventsPlaceholder />
            }
        </div>
    );
};

export default ProjectWishlistPage;
