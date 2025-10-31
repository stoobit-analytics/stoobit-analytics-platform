import { Widget } from "../../models/Widget";
import { useEffect, useState, memo } from "react";
import { authenticatedFetch } from "../../utils/authentication";
import { backendURL } from "../../utils/defaults";
import { useNavigate, useParams } from "react-router";
import { Status } from "../WidgetContainer";
import { Box, CircularProgress, Typography } from "@mui/material";
import { getStartTime } from "../AddWidget/TimeRangeSelector";
import { isIsoDate } from "./PieChartContainer";

type WidgetContainerProps = {
    widget: Widget;
    height: number | undefined;
    onStatusChanged: (status: Status) => void;
    retrigger: Boolean;
    onUpdateRetrigger: (b: boolean) => void;
};

// Optimized: Memoized component to prevent unnecessary re-renders
const NumberChartContainerComponent: React.FC<WidgetContainerProps> = ({ widget, height, onStatusChanged, onUpdateRetrigger, retrigger }) => {
    const { projectid } = useParams();
    const navigate = useNavigate();

    const [data, setData] = useState<number>(0);
    const [isLoading, setLoading] = useState(true);

    useEffect(() => {
        onStatusChanged('loading');
        setLoading(true);

        const sendable = { ...widget };
        if (!isIsoDate(sendable.end_time))
            sendable.end_time = new Date().toISOString();
        if (!isIsoDate(sendable.start_time))
            sendable.start_time = getStartTime(widget.start_time).toISOString();

        const formData = new FormData();
        formData.append("projectid", projectid!);
        formData.append("widget", JSON.stringify(sendable));

        authenticatedFetch(backendURL + `/widgets/data/number`, {
            method: "POST",
            body: formData
        })
            .then(json => {
                if (json.status === 401) navigate("/signin");
                setLoading(false);
                return json.json();
            })
            .then((result) => {
                setData(result.count);
                onStatusChanged('ok');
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

    return (<>
        <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            height="100%"
        >
            {isLoading ? (
                <CircularProgress />
            ) : widget.filters.length === 0 ? (
                <Typography>No Data to Display</Typography>
            ) : (
                <Typography variant="h2" fontWeight="bold">#{data}</Typography>
            )}
        </Box>
    </>);
};

// Export memoized component for better performance
export const NumberChartContainer = memo(NumberChartContainerComponent);