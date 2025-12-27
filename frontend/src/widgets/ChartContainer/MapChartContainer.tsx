import { Widget } from "../../models/Widget";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { Box, CircularProgress, Typography } from "@mui/material";
import { Status } from "../WidgetContainer";
import MapChart from "../Charts/MapChart";
import { isIsoDate } from "./PieChartContainer";
import { getStartTime } from "../AddWidget/TimeRangeSelector";
import { authenticatedFetch } from "../../utils/authentication";
import { backendURL } from "../../utils/defaults";

type WidgetContainerProps = {
    widget: Widget;
    height: number | undefined;
    onStatusChanged: (status: Status) => void;
    retrigger: Boolean;
    onUpdateRetrigger: (b: boolean) => void;
};

export const MapChartContainer: React.FC<WidgetContainerProps> = ({ widget, height, onStatusChanged, onUpdateRetrigger, retrigger }) => {
    const { projectid } = useParams();
    const navigate = useNavigate();

    const [events, setEvents] = useState<Record<string, number>>({});
    const [isLoading, setLoading] = useState(true);

    useEffect(() => {
        onStatusChanged('loading');
        setLoading(true);

        setEvents({});

        const sendable = { ...widget };
        if (!isIsoDate(sendable.end_time))
            sendable.end_time = new Date().toISOString();
        if (!isIsoDate(sendable.start_time))
            sendable.start_time = getStartTime(widget.start_time).toISOString();

        const formData = new FormData();
        formData.append("projectid", projectid!);
        formData.append("widget", JSON.stringify(sendable));

        authenticatedFetch(backendURL + `/widgets/data/map`, {
            method: "POST",
            body: formData
        })
            .then(json => {
                if (json.status === 401) navigate("/signin");

                setLoading(false);
                return json.json();
            })
            .then((result) => {
                setEvents(result);
                onStatusChanged('ok');
            })
            .catch(_ => {
                onStatusChanged('error');
            });

        if (retrigger) {
            onUpdateRetrigger(!retrigger);
        }
    }, [
        widget.type,
        widget.breakdown, widget.group, widget.filters,
        widget.start_time, widget.end_time,
        widget.unique_users, retrigger
    ]);

    console.log("events");
    console.log(events);

    return (<>
        <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            height="100%"
        >
            {isLoading ? (
                <CircularProgress />
            ) : events.length === 0 ? (
                <Typography>No Data to Display</Typography>
            ) : (
                <MapChart widget={widget} events={[]} mode="choropleth" countryData={events} />
            )}
        </Box>
    </>);
};