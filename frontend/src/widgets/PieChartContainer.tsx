import { PieChart } from "@mui/x-charts";
import { Widget } from "../models/Widget";
import { useEffect, useState } from "react";
import { authenticatedFetch } from "../utils/authentication";
import { PieChartRes, PieChartValues } from "../models/PieChartResult";
import { backendURL } from "../utils/defaults";
import { useNavigate } from "react-router";

type WidgetContainerProps = {
    widget: Widget;
    height: number | undefined
};

export const PieChartContainer: React.FC<WidgetContainerProps> = ({ widget, height }) => {
    const [data, setData] = useState<PieChartValues[]>([]);
    const navigate = useNavigate();
    useEffect(() => {
authenticatedFetch(backendURL + `/widgets/loadData`,
    {
        method: "POST",
        body: JSON.stringify(widget)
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

                console.log(d);
                for (let index = 0; index < d.length; index++) {
                    const element = d[index];
                    var value: PieChartValues = {label:"", value: 0, id: index};
                    value.label = element.name;
                    value.value = element.count;
                    ds.push(value);
                }
                setData(ds);
            });
    }, []);
    return <PieChart
        series={[
            {
                data: data,
            },
        ]}
        height={height}
    />;
}