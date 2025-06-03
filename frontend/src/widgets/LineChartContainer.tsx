import { LineChart, LineSeriesType } from "@mui/x-charts";
import { Widget } from "../models/Widget";
import { MakeOptional } from "@mui/x-internals/types";
import { useEffect, useState } from "react";
import { authenticatedFetch } from "../utils/authentication";
import { backendURL } from "../utils/defaults";
import { isIsoDate } from "./PieChartContainer";
import { getStartTime } from "./TimeRangeSelector";
import { data, useNavigate, useParams } from "react-router";
import { Event } from "../models/Event"

type WidgetContainerProps = {
    widget: Widget;
    height: number | undefined
};

type BackendResult = {
    [key: string]: {
        label: string;
        count: number;
        date: string;
    }[];
};

export const LineChartContainer: React.FC<WidgetContainerProps> = ({ widget, height }) => {
    const { projectid } = useParams();
    const navigate = useNavigate();

    const [data, setData] = useState<BackendResult>({});

    useEffect(() => {
        fetchData();
    }, [widget]);

    const fetchData = () => {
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
                if (json.status === 401) {
                    navigate("/signin");
                }
                return json.json();
            })
            .then((result: BackendResult) => {
                setData(result);
            });
    };

    const allDates = Array.from(
        new Set(
            Object.values(data)
                .flat()
                .map((point) => point.date)
        )
    ).sort((a, b) => new Date(a).getTime() - new Date(b).getTime());

    const allLabels = allDates.map(dateStr => {
        const anyPoint = Object.values(data).flat().find(p => p.date === dateStr);
        return anyPoint?.label ?? dateStr;
    });

    const series: Readonly<MakeOptional<LineSeriesType, 'type'>[]> = Object.entries(data).map(
        ([breakdownValue, points]) => {
            const pointMap = new Map(points.map(p => [p.date, p.count]));
            return {
                data: allDates.map(date => pointMap.get(date) ?? 0),
                label: breakdownValue,
                curve: 'linear',
                showMark: false,
                strictStepCurve: false,
                area: widget.type === "stackedline",
                stack: widget.type === "stackedline" ? "total" : undefined,
            };
        }
    );

    return (
        <LineChart
            margin={{ left: 0, right: 30, top: 30, bottom: 15 }}
            sx={{ height: height }}
            xAxis={[
                {
                    data: allLabels,
                    scaleType: "point",
                }
            ]}
            series={series}
            height={height}
        />
    );
};