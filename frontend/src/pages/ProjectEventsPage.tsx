import NavigationBar from "../components/NavigationBar";
import { useNavigate, useParams } from "react-router";

import { Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Box, Collapse, Button, Typography, Grid, Paper } from "@mui/material";
import { ChevronRightRounded, Pause } from "@mui/icons-material";
import { useEffect, useState } from "react";
import { authenticatedFetch } from "../utils/authentication";
import { backendURL } from "../utils/defaults";
import { formatDate } from "../utils/dateformatter";
import { Event } from "../models/Event";

import React from "react";
import PropsGrid from "../components/PropsGrid";
import NoEventsPlaceholder from "../components/NoEventsPlaceholder";
import LoadingOverlay from "../components/LoadingOverlay";
import LoadingComponent from "../components/LoadingComponent";

const ProjectEventsPage: React.FC = () => {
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
                <TableContainer sx={{ width: "90vw" }}>
                    <Table>
                        <TableHead>
                            <TableRow key={"header"}>
                                <TableCell>Event</TableCell>
                                <TableCell
                                    sx={{
                                        display: { xs: 'none', sm: 'none', md: 'table-cell' }
                                    }}
                                >
                                    User
                                </TableCell>
                                <TableCell>Time</TableCell>
                                <TableCell>Country</TableCell>
                                <TableCell></TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {events.map((event, index) => (
                                <React.Fragment key={event.id}>
                                    <TableRow
                                        onClick={() => handleRowClick(index)}
                                        sx={{
                                            cursor: 'pointer',
                                            '&:hover': {
                                                backgroundColor: 'rgba(0, 0, 0, 0.04)',
                                            },
                                            '& .MuiTableCell-root': {
                                                border: expandedRow === index ? 'bottom' : 'none',
                                            },
                                        }}
                                    >
                                        <TableCell>{event.name}</TableCell>
                                        <TableCell
                                            sx={{
                                                display: { xs: 'none', sm: 'none', md: 'table-cell' }
                                            }}
                                        >
                                            {event.defaultProps.user_id}
                                        </TableCell>
                                        <TableCell>{formatDate(event.time)}</TableCell>
                                        <TableCell>{event.defaultProps.country}</TableCell>
                                        <TableCell>
                                            <ChevronRightRounded
                                                sx={{
                                                    transition: 'transform 0.3s ease',
                                                    transform: expandedRow === index ? 'translateY(4.5px) rotate(90deg)' : 'translateY(4.5px) rotate(0deg)',
                                                    color: 'grey.400',
                                                    marginTop: '0px',
                                                }}
                                            />
                                        </TableCell>
                                    </TableRow>

                                    <TableRow>
                                        <TableCell colSpan={6} sx={{ padding: 0, }}>
                                            <Collapse in={expandedRow === index} timeout="auto" unmountOnExit>
                                                <Stack direction="column" sx={{ padding: 2 }} spacing={4.5}>
                                                    <PropsGrid data={event.defaultProps} />
                                                    <PropsGrid data={event.customProps} />
                                                </Stack>
                                            </Collapse>
                                        </TableCell>
                                    </TableRow>
                                </React.Fragment>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>

                <Box sx={{ paddingBottom: 3 }}>
                    <LoadingComponent open={loading}>
                        <Button
                        variant="outlined"
                        color="primary"
                        onClick={loadMore}
                        disabled={!loadMoreEnabled}
                        sx={{ borderRadius: 2.4, height: 45, px: 5, }}
                    >Load More...</Button>
                    </LoadingComponent>
                </Box>
            </Stack> : <NoEventsPlaceholder />
            }
        </div>
    );
};

export default ProjectEventsPage;
