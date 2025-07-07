import { BarChart } from "@mui/x-charts";
import { Widget } from "../../models/Widget";
import { useEffect, useState } from "react";
import { Status } from "../WidgetContainer";
import { useNavigate, useParams } from "react-router";
import { isIsoDate } from "./PieChartContainer";
import { getStartTime } from "../AddWidget/TimeRangeSelector";
import { authenticatedFetch } from "../../utils/authentication";
import { backendURL } from "../../utils/defaults";
import { Box, CircularProgress, Typography } from "@mui/material";

type WidgetContainerProps = {
    widget: Widget;
    height: number | undefined;
    onStatusChanged: (status: Status) => void;
    retrigger: Boolean;
    onUpdateRetrigger: (b: boolean) => void;
};

type BarChartResValue = {
    key: string;
    value: number;
};

type BarChartRes = {
    key: string;
    values: BarChartResValue[];
};

export const BarChartContainer: React.FC<WidgetContainerProps> = ({ widget, height, onStatusChanged, onUpdateRetrigger, retrigger }) => {
    const { projectid } = useParams();
    const navigate = useNavigate();

    const [data, setData] = useState<BarChartRes[] | undefined>();
    const [isLoading, setLoading] = useState(true);

    useEffect(() => {
        onStatusChanged('loading');
        setLoading(true);

        const sendable = { ...widget };
        if (!isIsoDate(sendable.end_time))
            sendable.end_time = new Date().toISOString();
        if (!isIsoDate(sendable.start_time))
            sendable.start_time = getStartTime(widget.start_time).toISOString();

        const formData = new FormData();
        formData.append("projectid", projectid!);
        formData.append("widget", JSON.stringify(sendable));

        authenticatedFetch(backendURL + `/widgets/data/barchart`, {
            method: "POST",
            body: formData
        })
            .then(json => {
                if (json.status === 401) navigate("/signin");
                setLoading(false);

                return json.json();
            })
            .then((result: BarChartRes[]) => {
                setData(result);

                if (result.length !== 0) {
                    onStatusChanged('ok');
                } else {
                    onStatusChanged('error');
                }
            })
            .catch(error => {
                console.error("Fehler beim Laden der Daten:", error);
                setData([]);
                onStatusChanged('error');
            })
            .finally(() => {
                setLoading(false);
            });

        if (retrigger) {
            onUpdateRetrigger(!retrigger);
        }
    }, [
        widget.type,
        widget.breakdown, widget.group, widget.filters,
        widget.start_time, widget.end_time,
        widget.unique_users, retrigger
    ]);
    if (data != undefined) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" height="100%">
                {isLoading ? (
                    <CircularProgress />
                ) : data && data.length === 0 ? (
                    <Typography>No Data to Display</Typography>
                ) : (
                    <BarChart
                        xAxis={[{ scaleType: 'band', data: data.map(val => ` ${val.key}`) }]}
                        series={Array.from(new Set(data.flatMap(group => group.values.map(v => v.key))))
                            .map((name) => ({
                                label: name,
                                data: data.map(group => {
                                    const match = group.values.find(v => v.key === name);
                                    return match ? match.value : 0;
                                }),
                            }))
                        }
                        height={height}
                    />
                )}
            </Box>
        );
    } else {
        return <></>
    }
}