import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { Box, CircularProgress, Typography } from "@mui/material";
import { Status } from "../WidgetContainer";
import MapChart from "../Charts/MapChart";
import { isIsoDate } from "./PieChartContainer";
import { getStartTime } from "../AddWidget/TimeRangeSelector";
import { authenticatedFetch } from "../../utils/authentication";
import { backendURL } from "../../utils/defaults";
import {WidgetDto} from "../../api/generated";

type MapResponse =
    | { type: "countries"; data: Record<string, number> }
    | { type: "coordinates"; data: { lon: number; lat: number }[] };

type WidgetContainerProps = {
    widget: WidgetDto;
    height: number | undefined;
    onStatusChanged: (status: Status) => void;
    retrigger: boolean;
    onUpdateRetrigger: (b: boolean) => void;
};

export const MapChartContainer: React.FC<WidgetContainerProps> = ({ widget, height, onStatusChanged, onUpdateRetrigger, retrigger }) => {
    const { projectid } = useParams();
    const navigate = useNavigate();

    const [response, setResponse] = useState<MapResponse | null>(null);
    const [isLoading, setLoading] = useState(true);

    useEffect(() => {
        onStatusChanged("loading");
        setLoading(true);
        setResponse(null);

        const sendable = { ...widget };

        if (!isIsoDate(sendable.end_time ?? "")) {
            sendable.end_time = new Date().toISOString();
        }

        if (!isIsoDate(sendable.start_time ?? "")) {
            sendable.start_time = getStartTime(widget.start_time ?? "").toISOString();
        }

        const formData = new FormData();
        formData.append("projectid", projectid!);
        formData.append("widget", JSON.stringify(sendable));

        authenticatedFetch(`${backendURL}/widgets/data/map`, {
            method: "POST",
            body: formData,
        })
            .then((res) => {
                if (res.status === 401) {
                    navigate("/signin");
                    return null;
                }
                return res.json();
            })
            .then((result: MapResponse | null) => {
                setLoading(false);

                if (!result) {
                    onStatusChanged("error");
                    return;
                }

                setResponse(result);
                onStatusChanged("ok");
            })
            .catch(() => {
                setLoading(false);
                onStatusChanged("error");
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

    const hasNoData =
        !response ||
        (response.type === "countries" && Object.keys(response.data).length === 0) ||
        (response.type === "coordinates" && response.data.length === 0);

    return (<>
        <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            height="100%"
        >
            {isLoading ? (
                <CircularProgress />
            ) : hasNoData ? (
                <Typography>No Data to Display</Typography>
            ) : (
                <MapChart widget={widget} mapType={response?.type} data={response.data} />
            )}
        </Box>
    </>);
};
