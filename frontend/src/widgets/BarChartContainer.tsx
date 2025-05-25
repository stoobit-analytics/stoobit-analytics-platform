import { BarChart } from "@mui/x-charts";
import { Widget } from "../models/Widget";
import { BarChartData } from "../models/BarChartData";
import { useEffect } from "react";

type WidgetContainerProps = {
    widget: Widget;
    height: number | undefined
};

export const BarChartContainer: React.FC<WidgetContainerProps> = ({ widget, height }) => {
    useEffect(() => {

    }, []);
    var example: BarChartData;
    example = {
        name: "Test",
        groups: [
            { values: [{ value: 100, name: "dsflj" }, { value: 200, name: "dslj" }], name: "dlsja" },
            { values: [{ value: 200, name: "dsflj" }, { value: 200, name: "dslj" }], name: "dlsjdfsa" }
        ]

    }
    const xAxisLabels = example.groups.map((val, idx) => ` ${val.name}`); // z. B. ["Group 1", "Group 2"]

    // Extrahiere alle unique value-Namen
    const seriesNames = Array.from(
        new Set(example.groups.flatMap(group => group.values.map(v => v.name)))
    );

    // Erzeuge Series-Daten
    const series = seriesNames.map((name) => ({
        label: name,
        data: example.groups.map(group => {
            const match = group.values.find(v => v.name === name);
            return match ? match.value : 0;
        })
    }));

    return (
        <BarChart
            xAxis={[{ scaleType: 'band', data: xAxisLabels }]}
            series={series}
            height={height}
            borderRadius={8}
        />
    );
}