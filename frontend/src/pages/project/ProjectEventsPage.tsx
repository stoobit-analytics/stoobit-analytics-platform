import { useNavigate, useParams } from "react-router";

import { Stack, Box, IconButton, } from "@mui/material";
import { useEffect, useState } from "react";
import { authenticatedFetch } from "../../utils/authentication";
import { backendURL } from "../../utils/defaults";
import { formatDate } from "../../utils/dateformatter";
import { Event } from "../../models/Event";

import React from "react";
import PropsGrid from "../../components/PropsGrid";
import NoEventsPlaceholder from "../../components/NoEventsPlaceholder";
import LoadingOverlay from "../../components/LoadingOverlay";
import LoadingComponent from "../../components/LoadingComponent";
import { Tag } from "../../models/Widget";
import FilterAltRoundedIcon from '@mui/icons-material/FilterAltRounded';
import FilterAltOffRoundedIcon from '@mui/icons-material/FilterAltOffRounded';
import FiltersSidebar from "../../widgets/AddWidget/FiltersSidebar";
import {Heading} from "../../components/text/Heading";
import {SAButton} from "../../components/buttons/SAButton";
import {SATable} from "../../components/SATable";

export type Filters = {
    unique_users: boolean;
    filters: Tag[];

    start_time: string;
    end_time: string;
};

const ProjectEventsPage: React.FC = () => {
    const navigate = useNavigate();
    const { projectid } = useParams();


    const [loading, setLoading] = useState(true);
    const [events, setEvents] = useState<Event[]>([]);
    const [loadMoreEnabled, setLoadMoreEnabled] = useState(true);
    const [filtersMenuExpanded, setFiltersMenuExpanded] = useState(false);
    const [filters, setFilters] = useState<Filters>({ unique_users: false, start_time: '', end_time: '', filters: [] });

    const handleClick = () => {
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
    useEffect(() => {
        loadMore(0);
    }, []);
    useEffect(() => {
        loadMore(0);
    }, [filters]);

    return (
        <>
            <Heading title="Events" subtitle="View, filter and analyze events of the last minutes" >

                <IconButton onClick={handleClick}>
                    {(filters.end_time === '' && filters.start_time === '' && !filters.unique_users && filters.filters.length === 0) ?
                        <FilterAltOffRoundedIcon />
                        : <FilterAltRoundedIcon />
                    }
                </IconButton>

            </Heading>


            {filtersMenuExpanded && <FiltersSidebar filters={filters} setFilters={setFilters}
                                                    onSubmit={(f) => {
                                                        setFilters(f);
                                                        setFiltersMenuExpanded(false);
                                                    }}/> }
            

            {loading && <LoadingOverlay />}
            {events ? <Stack
                direction="column"
                spacing={3}
                sx={{ paddingTop: 0 }}
            >

                <SATable
                    columns={[
                        { label: "Event", field: "name" },
                        { label: "User", field: "user_id", hiddenOn: "md" },
                        { label: "Time", field: "time" },
                        { label: "Country", field: "country" },
                    ]}
                    data={events.map(e => ({
                        id: e.id,
                        name: e.name,
                        user_id: e.defaultProps.user_id,
                        time: formatDate(e.time),
                        country: e.defaultProps.country,
                        defaultProps: e.defaultProps,
                        customProps: e.customProps,
                    }))}
                    renderExpanded={(row) => (
                        <>
                            <PropsGrid data={row.defaultProps} />
                            <PropsGrid data={row.customProps} />
                        </>
                    )}
                />


                <Box sx={{ paddingBottom: 3 }}>
                    <LoadingComponent open={loading}>
                        <SAButton
                            variant="outlined"
                            disabled={!loadMoreEnabled}
                            onClick={()=>loadMore(events.length)}
                        >
                            Load more...
                        </SAButton>
                    </LoadingComponent>
                </Box>
            </Stack> : <NoEventsPlaceholder />
            }
        </>
    );
};

export default ProjectEventsPage;
