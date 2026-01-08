import { useNavigate, useParams } from "react-router";

import { Stack, Box, IconButton, } from "@mui/material";
import { useEffect, useState } from "react";
import { formatDate } from "../../utils/dateformatter";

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
import {EventDto, usePostEventsProjectidIndex} from "../../api/generated";

export type Filters = {
    unique_users: boolean;
    filters: Tag[];
    start_time: string;
    end_time: string;
};

const ProjectEventsPage: React.FC = () => {
    const navigate = useNavigate();
    const { projectid } = useParams();

    useEffect(() => {
        if (!projectid) {
            navigate("/error");
        }
    }, [projectid, navigate]);

    if (!projectid) return null;

    const [offset, setOffset] = useState(0);
    const [events, setEvents] = useState<EventDto[]>([]);
    const [filtersMenuExpanded, setFiltersMenuExpanded] = useState(false);
    const [filters, setFilters] = useState<Filters>({
        unique_users: false,
        start_time: '',
        end_time: '',
        filters: []
    });

    const { mutate, data: newEvents, isPending } = usePostEventsProjectidIndex();

    // Funktion zum Laden der Events
    const loadEvents = (newOffset: number) => {
        mutate({
            projectid: projectid,
            index: newOffset.toString(),
            data: filters,
        });
    };

    // Initial load und bei Filter-Änderungen
    useEffect(() => {
        setOffset(0);
        setEvents([]);
        loadEvents(0);
    }, [filters]);

    // Events aktualisieren wenn neue Daten kommen
    useEffect(() => {
        if (newEvents) {
            if (offset === 0) {
                setEvents(newEvents);
            } else {
                setEvents(prev => [...prev, ...newEvents]);
            }
        }
    }, [newEvents]);

    const handleClick = () => {
        setFiltersMenuExpanded(!filtersMenuExpanded);
    };

    const loadMore = () => {
        const newOffset = events.length;
        setOffset(newOffset);
        loadEvents(newOffset);
    };

    const hasActiveFilters = filters.end_time !== '' ||
        filters.start_time !== '' ||
        filters.unique_users ||
        filters.filters.length > 0;

    const loadMoreEnabled = newEvents && newEvents.length > 0;

    return (
        <>
            <Heading title="Events" subtitle="View, filter and analyze events of the last minutes">
                <IconButton onClick={handleClick}>
                    {hasActiveFilters ?
                        <FilterAltRoundedIcon /> :
                        <FilterAltOffRoundedIcon />
                    }
                </IconButton>
            </Heading>

            {filtersMenuExpanded && (
                <FiltersSidebar
                    filters={filters}
                    setFilters={setFilters}
                    onSubmit={(f) => {
                        setFilters(f);
                        setFiltersMenuExpanded(false);
                    }}
                />
            )}

            {isPending && offset === 0 && <LoadingOverlay />}

            {events.length > 0 ? (
                <Stack direction="column" spacing={3} sx={{ paddingTop: 0 }}>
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
                            user_id: e.defaultProps?.user_id,
                            time: formatDate(e.time),
                            country: e.defaultProps?.country,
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
                        <LoadingComponent open={isPending}>
                            <SAButton
                                variant="outlined"
                                disabled={!loadMoreEnabled || isPending}
                                onClick={loadMore}
                            >
                                Load more...
                            </SAButton>
                        </LoadingComponent>
                    </Box>
                </Stack>
            ) : !isPending ? (
                <NoEventsPlaceholder />
            ) : null}
        </>
    );
};

export default ProjectEventsPage;