import { LineChart, LineSeriesType } from "@mui/x-charts";
import { Widget } from "../models/Widget";
import { MakeOptional } from "@mui/x-internals/types";
import { useEffect, useState } from "react";
import { authenticatedFetch } from "../utils/authentication";
import { backendURL } from "../utils/defaults";
import { isIsoDate } from "./PieChartContainer";
import { getStartTime } from "./TimeRangeSelector";
import { useNavigate, useParams } from "react-router";

type WidgetContainerProps = {
    widget: Widget;
    height: number | undefined;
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

export const LineChartContainer: React.FC<WidgetContainerProps> = ({ widget, height }) => {
    const { projectid } = useParams();
    const navigate = useNavigate();

    const [data, setData] = useState<DataPoints>({});
    const [format, setFormat] = useState<string>("");

    useEffect(() => {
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
                return json.json();
            })
            .then((result: BackendResult) => {
                setData(result.data_points);
                setFormat(result.format);
            });
    }, [widget]);

    const dates = extractSortedDates(data);
    const labels = generateLabels(dates, data, format);
    const series = generateSeries(data, dates, widget.type);

    return (
        <LineChart
            margin={{ left: 0, right: 30, top: 30, bottom: 15 }}
            sx={{ height }}
            xAxis={[
                {
                    data: labels,
                    scaleType: "point",
                    disableTicks: true
                }
            ]}
            series={series}
            height={height}
        />
    );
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
            showMark: false,
            strictStepCurve: false,
            area: chartType === "stackedline",
            stack: chartType === "stackedline" ? "total" : undefined,
        };
    });
}
