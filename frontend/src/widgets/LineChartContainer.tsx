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
            },
            {
                data: [1, 3, 4, 4, 6, 7],
                label: 'Series B',
            },
            {
                data: [1, 0, 2, 1, 5, 4],
                label: 'Series C',
            },
            {
                data: [3, 2, 4, 3, 7, 6],
                label: 'Series D',
            },
        ]}
        height={widgetHeight}
    />;
}