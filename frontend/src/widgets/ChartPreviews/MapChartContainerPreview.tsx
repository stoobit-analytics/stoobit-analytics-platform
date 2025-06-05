import { Box } from "@mui/material"
import { Widget } from "../../models/Widget";
import { MapChartContainer } from "../ChartContainer/MapChartContainer";

type MapChartContainerPreviewProps = {
   widget: Widget
   height: number
};

export const MapChartContainerPreview: React.FC<MapChartContainerPreviewProps> = ({ widget, height }) => {
    return <Box
        style={{
            height: "100%",
            padding: 50
        }}
    >
        <Box
            style={{
                height: "100%",
                borderRadius: "8px",
                overflow: 'hidden',
                width: "100%"
            }}
        >
            <MapChartContainer
                widget={widget}
                height={height}
                onStatusChanged={() => { }}
                onUpdateRetrigger={() => { }}
                retrigger={false}
            />
        </Box>
    </Box>
}