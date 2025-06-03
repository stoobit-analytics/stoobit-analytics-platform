import { LineChart, LineSeriesType } from "@mui/x-charts";
import { Widget } from "../models/Widget";
import { MakeOptional } from "@mui/x-internals/types";
import { useEffect } from "react";
import { PieChartRes, PieChartValues } from "../models/PieChartResult";
import { authenticatedFetch } from "../utils/authentication";
import { backendURL } from "../utils/defaults";
import { isIsoDate } from "./PieChartContainer";
import { getStartTime } from "./TimeRangeSelector";
import { useNavigate, useParams } from "react-router";

type WidgetContainerProps = {
    widget: Widget;
    height: number | undefined
};

export const LineChartContainer: React.FC<WidgetContainerProps> = ({ widget, height }) => {
    const { projectid } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        fetchData()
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

        authenticatedFetch(backendURL + `/widgets/data/linechart`,
            {
                method: "POST",
                body: formData
            }
        )
            .then(result => {
                if (result.status === 401) {
                    navigate("/signin");
                }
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
                } else {

                }
            });
    };

    const series: Readonly<MakeOptional<LineSeriesType, 'type'>[]> = exampleData.map((dataArr, i) => ({
        data: dataArr,
        label: `Series ${String.fromCharCode(65 + i)}`,
        curve: 'linear',
        showMark: false,
        strictStepCurve: false,
        area: widget.type === "stackedline" ? true : false,
        stack: widget.type === "stackedline" ? "total" : undefined,
    }));


    return <LineChart
        margin={{ left: 0, right: 30, top: 30, bottom: 15, }}
        sx={{ maxHeight: height }}
        xAxis={[{
            data: ["May 29", "May 30", "May 31", "Jun 1", "Jun 2", "Jun 3"],
            scaleType: "point",
        }]}
        series={series}
        height={height}
    />;
}

const exampleData = [
    [2, 5.5, 2, 8.5, 1.5, 5],
    [8, 6.5, 3, 9.5, 2.5, 6],
    [0, 6.5, 8, 9.5, 5.5, 6],
    [0, 6.7, 3, 9.5, 2.5, 6],
];
