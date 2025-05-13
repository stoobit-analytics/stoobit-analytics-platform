import { LineChart } from "@mui/x-charts";
import { Widget } from "../models/Widget";
import { widgetHeight } from "../pages/DashboardPage";

type WidgetContainerProps = {
    widget: Widget;
};

export const LineChartContainer: React.FC<WidgetContainerProps> = ({ widget }) => {
    return <LineChart
        margin={{ left: 0, right: 30, top: 30, bottom: 15, }}
        sx={{ maxHeight: widgetHeight }}
        xAxis={[{ data: [1, 2, 3, 5, 8, 10] }]}
        series={[
            {
                data: [2, 5.5, 2, 8.5, 1.5, 5],
                label: 'Series A',
                area: true,
                curve: 'linear',
                strictStepCurve: false,
                showMark: true,
                stack: 'total',
            },
             {
                data: [8, 6.5, 3, 9.5, 2.5, 6],
                label: 'Series A',
                area: true,
                curve: 'linear',
                strictStepCurve: false,
                showMark: true,
                stack: 'total',
            },
            {
                data: [0, 6.5, 3, 9.5, 2.5, 6],
                label: 'Series A',
                area: true,
                curve: 'linear',
                strictStepCurve: false,
                showMark: true,
                stack: 'total',
            },
        ]}
        height={widgetHeight}
    />;
}

// 'catmullRom' | 'linear' | 'monotoneX' | 'monotoneY' | 'natural' | 'step' | 'stepBefore' | 'stepAfter' | 'bumpY' | 'bumpX';