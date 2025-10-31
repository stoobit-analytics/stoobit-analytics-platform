import { PieChart } from "@mui/x-charts";
import { Widget } from "../../models/Widget";
import { useEffect, useState, memo, useCallback } from "react";
import { authenticatedFetch } from "../../utils/authentication";
import { PieChartRes, PieChartValues } from "../../models/PieChartResult";
import { backendURL } from "../../utils/defaults";
import { useNavigate, useParams } from "react-router";
import { Box, CircularProgress, Stack, Typography } from "@mui/material";
import { Status } from "../WidgetContainer";
import { getStartTime } from "../AddWidget/TimeRangeSelector";

type WidgetContainerProps = {
    widget: Widget;
    height: number | undefined;
    onStatusChanged: (status: Status) => void;
    retrigger: Boolean;
    onUpdateRetrigger: (b: boolean) => void;
};

// Optimized: Memoized component to prevent unnecessary re-renders
const PieChartContainerComponent: React.FC<WidgetContainerProps> = ({ widget, height, onStatusChanged, onUpdateRetrigger, retrigger }) => {
    const { projectid } = useParams();
    const navigate = useNavigate();

    const [data, setData] = useState<PieChartValues[]>([]);
    const [isLoading, setLoading] = useState(true);

    // Use useCallback to ensure stable function reference
    const fetchData = useCallback(() => {
        onStatusChanged('loading');
        setLoading(true);
        setData([]);

        const sendable = { ...widget };
        if (!isIsoDate(sendable.end_time))
            sendable.end_time = new Date().toISOString();
        if (!isIsoDate(sendable.start_time))
            sendable.start_time = getStartTime(widget.start_time).toISOString();


        const formData = new FormData();
        formData.append("projectid", projectid!);
        formData.append("widget", JSON.stringify(sendable));

        authenticatedFetch(backendURL + `/widgets/data/piechart`, {
            method: "POST",
            body: formData
        })
            .then(result => {
                if (result.status === 401) {
                    navigate("/signin");
                }
                setLoading(false);
                return result.json()
            }
            ).then((d: PieChartRes[]) => {
                if (d != null) {
                    var ds = [];

                    for (let index = 0; index < d.length; index++) {
                        const element = d[index];
                        var value: PieChartValues = { label: "", value: 0, id: index };
                        value.label = element.name;
                        value.value = element.count;
                        ds.push(value);
                    }
                    setData(ds);
                    onStatusChanged('ok');
                } else {
                    onStatusChanged('error');
                }
            });
    }, [projectid, widget, navigate, onStatusChanged]);
    
    // Optimized: Consolidated useEffect hooks to prevent duplicate fetches
    useEffect(() => {
        fetchData();
        if (retrigger) {
            onUpdateRetrigger(!retrigger);
        }
    }, [
        widget.breakdown, widget.group, widget.filters,
        widget.start_time, widget.end_time,
        widget.unique_users,
        retrigger,
        fetchData,
        onUpdateRetrigger
    ]);

    return (<>
        <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            height="100%"
            paddingLeft={3}
            paddingRight={3}
        >
            {isLoading ? (
                <CircularProgress />
            ) : data.length === 0 ? (
                <Typography>No Data to Display</Typography>
            ) : (

                <PieChart
                    sx={{ maxWidth: "380px" }}
                    series={[
                        {
                            data: data,
                            innerRadius: 16,
                            paddingAngle: 1,
                            cornerRadius: 5,
                            startAngle: -45,
                            endAngle: 320,
                            highlightScope: { fade: 'global' },
                            faded: { innerRadius: 30, additionalRadius: -30, color: 'gray' },

                        }
                    ]}
                    height={height}
                />
            )}
        </Box>
    </>);
};

// Export memoized component for better performance
export const PieChartContainer = memo(PieChartContainerComponent);

export function isIsoDate(str: string) {
    if (!/\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}.\d{3}Z/.test(str)) return false;
    const d = new Date(str);
    return !isNaN(d.getTime()) && d.toISOString() === str; // valid date 
};