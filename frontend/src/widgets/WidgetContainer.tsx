import { Box, Divider, IconButton, Stack, Typography } from "@mui/material";
import { Widget } from "../models/Widget";
import { PieChartContainer } from "./ChartContainer/PieChartContainer";
import { BarChartContainer } from "./ChartContainer/BarChartContainer";
import { LineChartContainer } from "./ChartContainer/LineChartContainer";
import { widgetHeight } from "../pages/DashboardPage";
import { WidgetOptionsMenu } from "./WidgetOptionsMenu";
import { useState } from "react";
import { SyncRounded } from "@mui/icons-material";
import { MapChartContainer } from "./ChartContainer/MapChartContainer";
import { NumberChartContainer } from "./ChartContainer/NumberChartContainer";

type WidgetContainerProps = {
    widget: Widget;
    key: string | number;

    onDelete: () => void;
    onEdit: () => void;
};

export type Status = 'ok' | 'error' | 'loading';

const colorMap: Record<Status, string> = {
    ok: '#25BE2D',
    error: 'error.main',
    loading: 'grey'
};

export const WidgetContainer: React.FC<WidgetContainerProps> = ({ widget, key, onDelete, onEdit }) => {
    const [status, setStatus] = useState<Status>("loading");
    const [retrigger, setRetrigger] = useState(false);



    const color = colorMap[status];

    return <Stack
        key={key}
        direction="column"
        height={widgetHeight}
        style={{
            border: "1px solid #ddd",
            borderRadius: "8px",
            overflow: 'hidden',
            width: "100%",
            padding: 0
        }}
    >
        <Stack
            width="100%"
            direction="row"
            alignItems={"center"}
            paddingLeft={1.5}
        >
            <Box
                sx={{
                    width: 7,
                    height: 7,
                    borderRadius: '50%',
                    backgroundColor: `${color}`,
                }}
            />

            <Typography
                sx={{
                    padding: 1.5,
                    paddingLeft: 1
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
            {/*  <IconButton
                sx={{
                    ...(status === 'loading' && {
                        animation: 'spin 2s linear infinite',
                        '@keyframes spin': {
                            '0%': {
                                transform: 'rotate(360deg)',
                            },
                            '100%': {
                                transform: 'rotate(0deg)',
                            },
                        },
                    }),
                }}
                onClick={() => {
                    setRetrigger(true);
                }}>
                <SyncRounded />
            </IconButton> */}
            <WidgetOptionsMenu
                onDelete={() => onDelete() }
                onEdit={() => onEdit() }
            />
        </Stack>

        <Divider sx={{ my: 0 }} />

        {(() => {
            if (widget.type === "line" || widget.type === "stackedline") {
                return <LineChartContainer retrigger={retrigger} onUpdateRetrigger={(b: boolean) => setRetrigger(b)} onStatusChanged={(status: Status) => setStatus(status)} widget={widget} height={widgetHeight - 100} />
            } else if (widget.type === "bar") {
                return <BarChartContainer widget={widget} height={widgetHeight - 100} retrigger={retrigger} onUpdateRetrigger={(b: boolean) => setRetrigger(b)} onStatusChanged={(status: Status) => setStatus(status)} />
            } else if (widget.type === "pie") {
                return <PieChartContainer retrigger={retrigger} onUpdateRetrigger={(b: boolean) => setRetrigger(b)} onStatusChanged={(status: Status) => setStatus(status)} widget={widget} height={widgetHeight - 100} />
            } else if (widget.type === "map") {
                return <MapChartContainer retrigger={retrigger} onUpdateRetrigger={(b: boolean) => setRetrigger(b)} onStatusChanged={(status: Status) => setStatus(status)} widget={widget} height={widgetHeight - 100} />
            } else if (widget.type === "number") {
                return <NumberChartContainer retrigger={retrigger} onUpdateRetrigger={(b: boolean) => setRetrigger(b)} onStatusChanged={(status: Status) => setStatus(status)} widget={widget} height={widgetHeight - 100} />
            }
        })()}
    </Stack>;
};