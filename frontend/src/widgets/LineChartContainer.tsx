import React, { JSX } from "react";

import { LineChart, LineSeriesType } from "@mui/x-charts";
import { Widget } from "../models/Widget";
import { widgetHeight } from "../pages/DashboardPage";
import { MakeOptional } from "@mui/x-internals/types";

type WidgetContainerProps = {
    widget: Widget;
};

export function LineChartContainer({ widget }: WidgetContainerProps): JSX.Element {
    const series: Readonly<MakeOptional<LineSeriesType, 'type'>[]> = exampleData.map((dataArr, i) => ({
        data: dataArr,
        label: `Series ${String.fromCharCode(65 + i)}`, 
        curve: 'linear',
        strictStepCurve: false,
        showMark: true,
        area: widget.type === "stackedline" ? true : false,
        stack: widget.type === "stackedline" ? "total" : undefined,
    }));


    return <LineChart
        margin={{ left: 0, right: 30, top: 30, bottom: 15, }}
        sx={{ maxHeight: widgetHeight }}
        xAxis={[{ data: [1, 2, 3, 5, 8, 10] }]}
        series={series}
        height={widgetHeight}
    />;
}

// 'catmullRom' | 'linear' | 'monotoneX' | 'monotoneY' | 'natural' | 'step' | 'stepBefore' | 'stepAfter' | 'bumpY' | 'bumpX';

const exampleData = [
    [2, 5.5, 2, 8.5, 1.5, 5],
    [8, 6.5, 3, 9.5, 2.5, 6],
    [0, 6.5, 8, 9.5, 5.5, 6],
    [0, 6.7, 3, 9.5, 2.5, 6],
];
