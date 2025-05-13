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
            
        ]}
        height={widgetHeight}
    />;
}