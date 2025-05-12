import { Box } from "@mui/material";
import { Widget } from "../models/Widget";
import { PieChart } from "@mui/x-charts";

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
        <PieChart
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
        />
    </Box>;
};