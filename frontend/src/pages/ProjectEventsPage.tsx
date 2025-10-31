import NavigationBar from "../components/NavigationBar";
import { useNavigate, useParams } from "react-router";

import { Stack, Table, TableBody, TableContainer, TableHead, TableRow, Box, Collapse, Button, Typography, Grid, Paper, tableCellClasses, withStyles, TableCell, IconButton, Menu, MenuItem } from "@mui/material";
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
import { Tag, Widget } from "../models/Widget";
import FilterAltRoundedIcon from '@mui/icons-material/FilterAltRounded';
import FilterAltOffRoundedIcon from '@mui/icons-material/FilterAltOffRounded';
import Sidebar from "../components/ProjectsSidebar";
import AddWidgetSidebar from "../widgets/AddWidget/AddWidgetSidebar";
import FiltersSidebar from "../widgets/AddWidget/FiltersSidebar";

export type Filters = {
    unique_users: boolean;
    filters: Tag[];

    start_time: string;
    end_time: string;
};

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
    const [filtersMenuExpanded, setFiltersMenuExpanded] = useState(false);
    const [filters, setFilters] = useState<Filters>({ unique_users: false, start_time: '', end_time: '', filters: [] });
    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
    setFiltersMenuExpanded(!filtersMenuExpanded);
  };
    const loadMore = (l: number) => {
        authenticatedFetch(
            backendURL + `/events/${projectid}/` + l,
            {
                method: 'POST',
                body: JSON.stringify(filters)
            })
            .then(response => {
                if (response.status === 401) {
                    throw new Error("unauthorized");
                }
                return response.json();
            })
            .then(data => {
                if (data != null) {
                    if(l > 0) {
                    var temp = events;
                    temp = temp.concat(data);
                    setEvents(temp);
                    } else {
                        setEvents(data);
                    }
                    setLoadMoreEnabled(true);
                } else {
                    setLoadMoreEnabled(false);
                }
                setLoading(false);
            })
            .catch(_ => {
                navigate("/signin");
            });
    };
    
    // Optimized: Combined useEffect with proper dependencies
    useEffect(() => {
        loadMore(0);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [filters]);

    return (
        <div>
{filtersMenuExpanded && <FiltersSidebar filters={filters} setFilters={setFilters}
            onSubmit={(f) => {
                setFilters(f);
                setFiltersMenuExpanded(false);
            }}/> }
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
                            <TableRow key={"filters"}>
                            
                                <TableCell sx={{
                                    borderBottom: "none"
                                }}>
                                    <IconButton onClick={handleClick}>
                                    {(filters.end_time === '' && filters.start_time === '' && filters.unique_users == false && filters.filters.length === 0) ?
                                        <FilterAltOffRoundedIcon />
                                        : <FilterAltRoundedIcon />
                                    }
                                    </IconButton>
                                </TableCell>
                            </TableRow>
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
                            onClick={()=>loadMore(events.length)}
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
