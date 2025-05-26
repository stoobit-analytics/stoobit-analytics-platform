import { PieChart } from "@mui/x-charts";
import { Widget } from "../models/Widget";
import { useEffect, useState } from "react";
import { authenticatedFetch } from "../utils/authentication";
import { PieChartRes, PieChartValues } from "../models/PieChartResult";
import { backendURL } from "../utils/defaults";
import { useNavigate } from "react-router";
import { getStartTime } from "./TimeRangeSelector";
import { Box, CircularProgress, Typography } from "@mui/material";

type WidgetContainerProps = {
    widget: Widget;
    height: number | undefined
};

export const PieChartContainer: React.FC<WidgetContainerProps> = ({ widget, height }) => {
    const [data, setData] = useState<PieChartValues[]>([]);
    const [isLoading, setLoading] = useState(true);

    const navigate = useNavigate();
    useEffect(() => {
        setLoading(true);
        setData([]);

        // TODO: Temporary Fix
        const sendable = { ...widget };
        if (!isIsoDate(sendable.end_time)) {
            const now = new Date();
            now.setHours(now.getHours() + 2);
            sendable.end_time = now.toISOString();
        }
        if (!isIsoDate(sendable.start_time)) {
            sendable.start_time = getStartTime(widget.start_time).toISOString();
        }

        console.log(sendable)
        authenticatedFetch(backendURL + `/widgets/loadData`,
            {
                method: "POST",
                body: JSON.stringify(sendable)
            }
        )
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
                }
            });
    }, [
        widget.breakdown, widget.group, widget.filters,
        widget.start_time, widget.end_time,
        widget.unique_users
    ]);

    return <Box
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
                        highlightScope: { fade: 'global', highlight: 'item' },
                        faded: { innerRadius: 30, additionalRadius: -30, color: 'gray' },

                    }
                ]}
                height={height}
            />
        )}
    </Box>;
};
function isIsoDate(str: string) {
    if (!/\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}.\d{3}Z/.test(str)) return false;
    const d = new Date(str);
    return !isNaN(d.getTime()) && d.toISOString() === str; // valid date 
};