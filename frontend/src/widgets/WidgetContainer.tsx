import { Box, Divider, Stack, Typography } from "@mui/material";
import { Widget } from "../models/Widget";
import { PieChartContainer } from "./PieChartContainer";
import { BarChartContainer } from "./BarChartContainer";
import { LineChartContainer } from "./LineChartContainer";
import { widgetHeight } from "../pages/DashboardPage";
import WidgetOptionsMenu from "./WidgetOptionsMenu";

type WidgetContainerProps = {
    widget: Widget;
    key: string | number;
};

export const WidgetContainer: React.FC<WidgetContainerProps> = ({ widget, key }) => {
    return <Stack
        key={key}
        direction="column"
        height={widgetHeight}
        style={{
            border: "1px solid #ddd",
            borderRadius: "8px",
            width: "100%",
            padding: 0
        }}
    >
        <Stack width="100%" direction="row">
            <Typography
                sx={{
                    padding: 1.5,
                   
                }}
                fontWeight={"bold"}
            >{widget.title}</Typography>

            <Typography
                sx={{
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    padding: 1.5,
                    paddingLeft: 0
                }}
                color="grey"
            >
                ({widget.start_time + (widget.unique_users ? ", Unique Users" : "")})
            </Typography>

            <Box flexGrow={1} />
            <WidgetOptionsMenu />
        </Stack>

        <Divider sx={{ my: 0 }} />

        {(() => {
            if (widget.type === "line" || widget.type === "stackedline") {
                return <LineChartContainer widget={widget} height={widgetHeight - 100} />
            } else if (widget.type === "bar") {
                return <BarChartContainer widget={widget} height={widgetHeight - 100} />
            } else if (widget.type === "pie") {
                return <PieChartContainer widget={widget} height={widgetHeight - 100} />
            }
        })()}
    </Stack>;
};