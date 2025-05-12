import { Box } from "@mui/material";
import { Widget } from "../models/Widget";
import { BarChart, LineChart, PieChart } from "@mui/x-charts";

type WidgetContainerProps = {
    widget: Widget;
    key: number;
};

export const WidgetContainer: React.FC<WidgetContainerProps> = ({ widget, key }) => {
    return <Box
        key={key}
        style={{
            border: "1px solid #ddd",
            borderRadius: "8px",
            width: "100%",
            padding: 0
        }}
    >
        {(() => {
            if (widget.type === "line") {
                return <LineChart
                    xAxis={[{ data: [1, 2, 3, 5, 8, 10] }]}
                    series={[
                        {
                            data: [2, 5.5, 2, 8.5, 1.5, 5],
                        },
                    ]}
                    height={300}
                />;
            } else if (widget.type === "bar") {
                return <BarChart
                    xAxis={[{ scaleType: 'band', data: ['group A', 'group B', 'group C'] }]}
                    series={[{ data: [4, 3, 5] }, { data: [1, 6, 3] }, { data: [2, 5, 6] }]}
                    height={300}
                />;
            } else if (widget.type === "pie") {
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
                    height={300}
                />;
            }
        })()}
    </Box>;
};