import { PieChart } from "@mui/x-charts";
import { Widget } from "../models/Widget";
import { useEffect, useState } from "react";
import { authenticatedFetch } from "../utils/authentication";
import { PieChartRes, PieChartValues } from "../models/PieChartResult";
import { backendURL } from "../utils/defaults";
import { useNavigate } from "react-router";
import { getStartTime } from "./TimeRangeSelector";

type WidgetContainerProps = {
    widget: Widget;
    height: number | undefined
};

export const PieChartContainer: React.FC<WidgetContainerProps> = ({ widget, height }) => {
    const [data, setData] = useState<PieChartValues[]>([]);
    const navigate = useNavigate();
    useEffect(() => {
        setData([])

        const sendable = { ...widget };
        sendable.end_time = new Date().toISOString();
        sendable.start_time = getStartTime(widget.start_time).toISOString()

        console.log(sendable.start_time)
        console.log(sendable.end_time)

        authenticatedFetch(backendURL + `/widgets/loadData`,
            {
                method: "POST",
                body: JSON.stringify(sendable)
            }
        )
            .then(result => {
                if (result.status === 401) {
                    navigate("/signin");
                }
                return result.json()
            }
            ).then((d: PieChartRes[]) => {
                var ds = [];

                for (let index = 0; index < d.length; index++) {
                    const element = d[index];
                    var value: PieChartValues = { label: "", value: 0, id: index };
                    value.label = element.name;
                    value.value = element.count;
                    ds.push(value);
                }
                setData(ds);
            });
    }, [widget]);

    return <PieChart

        series={[
            {
                data: data,
            },
        ]}
        height={height}
    />;
}