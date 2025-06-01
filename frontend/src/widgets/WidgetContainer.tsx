import { Box, Divider, IconButton, Stack, Typography } from "@mui/material";
import { Widget } from "../models/Widget";
import { PieChartContainer } from "./PieChartContainer";
import { BarChartContainer } from "./BarChartContainer";
import { LineChartContainer } from "./LineChartContainer";
import { widgetHeight } from "../pages/DashboardPage";
import WidgetOptionsMenu from "./WidgetOptionsMenu";
import SyncIcon from '@mui/icons-material/Sync';
import { green } from "@mui/material/colors";
import { useState } from "react";
import { transform } from "framer-motion";

type WidgetContainerProps = {
    widget: Widget;
    key: string | number;
};

export type Status = 'ok' | 'error' | 'loading';

const colorMap: Record<Status, string> = {
  ok: '#25BE2D',
  error: '#B93A3D',
  loading: '#ff9900'
};

export const WidgetContainer: React.FC<WidgetContainerProps> = ({ widget, key }) => {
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
            width: "100%",
            padding: 0
        }}
    >
        <Stack width="100%" direction="row"
                alignItems={"center"}>
<Box
width={8}
height={"100%"}
sx={{bgcolor: color}}
style={{
            border: "0px solid",
            borderTopLeftRadius: "8px",
            padding: 0,
        }}
>

</Box>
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
            <IconButton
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
                <SyncIcon/>
                </IconButton>                        
            <WidgetOptionsMenu />
        </Stack>

        <Divider sx={{ my: 0 }} />

        {(() => {
            if (widget.type === "line" || widget.type === "stackedline") {
                return <LineChartContainer widget={widget} height={widgetHeight - 100} />
            } else if (widget.type === "bar") {
                return <BarChartContainer widget={widget} height={widgetHeight - 100} />
            } else if (widget.type === "pie") {
                return <PieChartContainer retrigger={retrigger} onUpdateRetrigger={(b:boolean) => setRetrigger(b)} onStatusChanged={(status: Status) => setStatus(status)} widget={widget} height={widgetHeight - 100} />
            }
        })()}
    </Stack>;
};