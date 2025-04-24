import NavigationBar from "../components/NavigationBar";
import { useNavigate, useParams } from "react-router";

import { Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Box, Collapse, Button, Typography } from "@mui/material";
import { ChevronRightRounded } from "@mui/icons-material";
import { useEffect, useState } from "react";
import { authenticatedFetch } from "../utils/authentication";
import { backendURL } from "../utils/defaults";
import { formatDate } from "../utils/dateformatter";
import { Event } from "../models/Event";

import React from "react";

const ProjectEventsPage: React.FC = () => {
    const navigate = useNavigate();
    const { projectid } = useParams();

    const [expandedRow, setExpandedRow] = useState<number | null>(null);
    const handleRowClick = (rowIndex: number) => {
        setExpandedRow(expandedRow === rowIndex ? null : rowIndex);
    };

    const [events, setEvents] = useState<Event[]>([])

    useEffect(() => {
        authenticatedFetch(backendURL + `/events/${projectid}`)
            .then(response => {
                if (response.status === 401) {
                    throw new Error("unauthorized");
                }
                return response.json();
            })
            .then(data => {
                setEvents(data);
            })
            .catch(_ => {
                navigate("/signin");
            });
    }, []);

    return (
        <div>
            <NavigationBar />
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
                                <TableCell>User</TableCell>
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
                                                border: expandedRow === index ? 'none' : 'none',
                                            },
                                        }}
                                    >
                                        <TableCell>{event.name}</TableCell>
                                        <TableCell>{event.defaultProps.user_id}</TableCell>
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
                                        <TableCell colSpan={5} sx={{ padding: 0, }}>
                                            <Collapse in={expandedRow === index} timeout="auto" unmountOnExit>
                                                <Box sx={{ padding: 2 }}>
                                                    <pre style={{ whiteSpace: 'pre-wrap', wordWrap: 'break-word' }}>
                                                        {JSON.stringify(event.defaultProps, null, 2)}
                                                    </pre>
                                                </Box>
                                            </Collapse>
                                        </TableCell>
                                    </TableRow>
                                </React.Fragment>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>

                <Box sx={{ paddingBottom: 3 }}>
                    <Button
                        variant="outlined"
                        color="primary"
                        onClick={() => { }}
                        sx={{ borderRadius: 2.4, height: 45, px: 5, }}
                    >Load More...</Button>
                </Box>
            </Stack> : <Box
                sx={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    textAlign: 'center',
                }}
            >
                <Box textAlign="center">
                    <Typography variant="h4">No events tracked yet.</Typography>
                    <Typography color="textSecondary">
                        Follow our documentation to start tracking your first events.
                    </Typography>
                </Box>
            </Box >
            }
        </div>
    );
};

export default ProjectEventsPage;
