import { Widget } from "../../models/Widget";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { Box, CircularProgress, Stack, Typography } from "@mui/material";
import { Status } from "../WidgetContainer";
import MapChart from "../Charts/MapChart";

type WidgetContainerProps = {
    widget: Widget;
    height: number | undefined;
    onStatusChanged: (status: Status) => void;
    retrigger: Boolean;
    onUpdateRetrigger: (b: boolean) => void;
};

export const MapChartContainer: React.FC<WidgetContainerProps> = ({ widget }) => {
    const { projectid } = useParams();

    const [data, setData] = useState([]);
    const [isLoading, setLoading] = useState(true);

    const navigate = useNavigate();
    useEffect(() => {
        
    }, [
        widget.breakdown, widget.group, widget.filters,
        widget.start_time, widget.end_time,
        widget.unique_users,
    ]);

    return (<>
        <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            height="100%"
        >
            {!isLoading ? (
                <CircularProgress />
            ) : data.length !== 0 ? (
                <Typography>No Data to Display</Typography>
            ) : (
               <MapChart />
            )}
        </Box>
    </>);
};