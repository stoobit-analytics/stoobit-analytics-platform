import { Box } from "@mui/material";
import { Widget } from "../models/Widget";
import { PieChartContainer } from "./PieChartContainer";
import { BarChartContainer } from "./BarChartContainer";
import { LineChartContainer } from "./LineChartContainer";
import { widgetHeight } from "../pages/DashboardPage";

type WidgetContainerProps = {
    widget: Widget;
    key: string | number;
};

export const WidgetContainer: React.FC<WidgetContainerProps> = ({ widget, key }) => {
    return <Box
        key={key}
        height={widgetHeight}
        style={{
            border: "1px solid #ddd",
            borderRadius: "8px",
            width: "100%",
            padding: 0
        }}
    >
        {(() => {
            if (widget.type === "line" || widget.type === "stackedline") {
                return <LineChartContainer widget={widget} height={widgetHeight} />
            } else if (widget.type === "bar") {
                return <BarChartContainer widget={widget} height={widgetHeight} />
            } else if (widget.type === "pie") {
                return <PieChartContainer widget={widget} height={widgetHeight} />
            }
        })()}
    </Box>;
};