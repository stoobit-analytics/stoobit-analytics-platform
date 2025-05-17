import { PieChart } from "@mui/x-charts";
import { Widget } from "../models/Widget";
import { widgetHeight } from "../pages/DashboardPage";

type WidgetContainerProps = {
    widget: Widget;
};

export const PieChartContainer: React.FC<WidgetContainerProps> = ({ widget }) => {
    return <PieChart
        series={[
            {
                data: [
                    { id: 0, value: 10, label: 'series A' },
                    { id: 1, value: 15, label: 'series B' },
                    { id: 2, value: 20, label: 'series C' },
                ],
            },
        ]}
        height={widgetHeight}
    />;
}