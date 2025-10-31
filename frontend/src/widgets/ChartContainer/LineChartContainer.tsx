import { LineChart, LineSeriesType } from "@mui/x-charts";
import { Widget } from "../../models/Widget";
import { MakeOptional } from "@mui/x-internals/types";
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

type BackendResult = {
    data_points: DataPoints;
    format: string;
};

type DataPoints = {
    [key: string]: {
        count: number;
        date: string;
    }[];
};

// Optimized: Memoized component to prevent unnecessary re-renders
const LineChartContainerComponent: React.FC<WidgetContainerProps> = ({ widget, height, onStatusChanged, onUpdateRetrigger, retrigger }) => {
    const { projectid } = useParams();
    const navigate = useNavigate();

    const [data, setData] = useState<DataPoints>({});
    const [format, setFormat] = useState<string>("");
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

        authenticatedFetch(backendURL + `/widgets/data/linechart`, {
            method: "POST",
            body: formData
        })
            .then(json => {
                if (json.status === 401) navigate("/signin");
                setLoading(false);
                return json.json();
            })
            .then((result: BackendResult) => {
                setData(result.data_points);
                setFormat(result.format);
                if (Object.keys(result.data_points).length !== 0) {
                    onStatusChanged('ok');
                } else {
                    onStatusChanged('error');
                }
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

    const dates = extractSortedDates(data);
    const labels = generateLabels(dates, data, format);
    const series = generateSeries(data, dates, widget.type);

    return (<>
        <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            height="100%"
        >
            {isLoading ? (
                <CircularProgress />
            ) : Object.keys(data).length === 0 ? (
                <Typography>No Data to Display</Typography>
            ) : (
                <LineChart
                    margin={{ left: 0, right: 30, top: 10, bottom: 0 }}
                    sx={{ height }}
                    xAxis={[
                        {
                            data: labels,
                            scaleType: "band"
                        }
                    ]}
                    yAxis={[
                        {
                            valueFormatter: (value: number) => Number.isInteger(value) ? value.toString() : '',
                            tickMinStep: 1,
                        }
                    ]}
                    series={series}
                    height={height}
                />
            )}
        </Box>
    </>);
};

function extractSortedDates(data: DataPoints): string[] {
    return Array.from(
        new Set(Object.values(data).flat().map((point) => point.date))
    ).sort((a, b) => new Date(a).getTime() - new Date(b).getTime());
}

function formatDate(dateStr: string, format: string): string {
    const date = new Date(dateStr);

    const pad = (num: number) => String(num).padStart(2, '0');

    switch (format) {
        case "hour":
            return `${date.toLocaleString(undefined, {
                month: "short",
                day: "2-digit",
                hour: "numeric",
                hour12: true
            })}`;
        case "day":
            return `${date.toLocaleDateString(undefined, {
                month: "short",
                day: "2-digit"
            })}`;
        case "week":
            const start = new Date(dateStr);
            const end = new Date(start);
            end.setDate(start.getDate() + 6);
            return `${start.toLocaleDateString(undefined, { month: "short", day: "2-digit" })}-${pad(end.getDate())}`;
        case "month":
            return new Intl.DateTimeFormat(undefined, {
                month: "short",
                year: "numeric"
            }).format(date);
        default:
            return dateStr;
    }
}

function generateLabels(dates: string[], data: DataPoints, format: string): string[] {
    return dates.map(dateStr => {
        const anyPoint = Object.values(data).flat().find(p => p.date === dateStr);
        const baseDate = anyPoint?.date ?? dateStr;
        return formatDate(baseDate, format);
    });
}

function generateSeries(
    data: DataPoints,
    dates: string[],
    chartType: Widget["type"]
): Readonly<MakeOptional<LineSeriesType, 'type'>[]> {
    return Object.entries(data).map(([label, points]) => {
        const pointMap = new Map(points.map(p => [p.date, p.count]));
        return {
            data: dates.map(date => pointMap.get(date) ?? 0),
            label,
            curve: 'linear',
            strictStepCurve: false,
            area: chartType === "stackedline",
            stack: chartType === "stackedline" ? "total" : undefined,
        };
    });
}

// Export memoized component for better performance
export const LineChartContainer = memo(LineChartContainerComponent);
