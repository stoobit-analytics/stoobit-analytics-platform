import NavigationBar from "../components/NavigationBar";
import { useParams } from "react-router";

import { Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Box, Collapse, Button } from "@mui/material";
import { ChevronRightRounded } from "@mui/icons-material";
import { useState } from "react";

const ProjectEventsPage: React.FC = () => {
    const { projectid } = useParams();

    const [expandedRow, setExpandedRow] = useState<number | null>(null);
    const handleRowClick = (rowIndex: number) => {
        setExpandedRow(expandedRow === rowIndex ? null : rowIndex);
    };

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
                <TableContainer sx={{ width: "90vw" }}>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>Event</TableCell>
                                <TableCell>User</TableCell>
                                <TableCell>Time</TableCell>
                                <TableCell>Country</TableCell>
                                <TableCell></TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((row, index) => (
                                <>
                                    <TableRow
                                        key={row}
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
                                        <TableCell>Sign In</TableCell>
                                        <TableCell>qwertz-456j-oIl9</TableCell>
                                        <TableCell>{formatDate("2025-04-24T10:00:00")}</TableCell>
                                        <TableCell>Germany</TableCell>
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
                                                        {JSON.stringify({ eventDetails: 'More info about the event...', additionalData: 'Other metadata' }, null, 2)}
                                                    </pre>
                                                </Box>
                                            </Collapse>
                                        </TableCell>
                                    </TableRow>
                                </>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>

                <Box sx={{ paddingBottom: 3 }}>
                    <Button
                        variant="outlined"
                        color="primary"
                        onClick={() => {
                            
                        }}
                        sx={{
                            borderRadius: 2.4,
                            height: 45,
                            px: 5,
                        }}
                    >Load More...</Button>
                </Box>
            </Stack>
        </div>
    );
};

const formatDate = (dateString: string): string => {
    const date = new Date(dateString);

    const formatter = new Intl.DateTimeFormat('en-GB', {
        year: 'numeric',
        month: 'numeric',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
        timeZone: 'Europe/Berlin',
        timeZoneName: 'short',
    });

    return formatter.format(date);
};

export default ProjectEventsPage;
