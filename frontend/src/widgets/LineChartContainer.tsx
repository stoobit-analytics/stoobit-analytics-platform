import { LineChart } from "@mui/x-charts";
import { Widget } from "../models/Widget";
import { widgetHeight } from "../pages/DashboardPage";

type WidgetContainerProps = {
    widget: Widget;
};

export const LineChartContainer: React.FC<WidgetContainerProps> = ({ widget }) => {
    return <LineChart
        xAxis={[{ data: [1, 2, 3, 5, 8, 10] }]}
        series={[
            {
                data: [2, 5.5, 2, 8.5, 1.5, 5],
            },
        ]}
        height={widgetHeight}
    />;
}