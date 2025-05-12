import * as React from 'react';

import { useNavigate, useParams } from "react-router";
import { useEffect, useState } from 'react';
import { authenticatedFetch } from '../utils/authentication';
import { backendURL } from '../utils/defaults';
import { Widget } from '../models/Widget';
import { Box, Button, Stack } from '@mui/material';

import AddRoundedIcon from '@mui/icons-material/AddRounded';
import { WidgetContainer } from '../widgets/WidgetContainer';
import theme from '../theme';

const example: Widget[][] = [
    [
        {
            type: "bar",
            unique_users: true,
            breakdown: "country",
            filters: [],
            group: {key: "os", values: ["iOS", "Android"]},
            start_time: "2025-05-01T00:00:00Z",
            end_time: "2025-05-07T23:59:59Z"
        },
        {
            type: "line",
            unique_users: false,
            breakdown: "city",
            filters: [{ key: "os", values: ["iOS", "Android"] }],
            group: {key: "os", values: ["iOS", "Android"]},
            start_time: "2025-04-01T00:00:00Z",
            end_time: "2025-04-30T23:59:59Z"
        },
        {
            type: "pie",
            unique_users: true,
            breakdown: "gender",
            filters: [{ key: "age", values: ["18-24", "25-34"] }],
            group: {key: "os", values: ["iOS", "Android"]},
            start_time: "2025-05-01T00:00:00Z",
            end_time: "2025-05-10T23:59:59Z"
        },
    ],
    [
        {
            type: "pie",
            unique_users: false,
            breakdown: "device",
            filters: [],
            group: {key: "os", values: ["iOS", "Android"]},
            start_time: "2025-03-01T00:00:00Z",
            end_time: "2025-03-31T23:59:59Z"
        }
    ],
    [
        {
            type: "bar",
            unique_users: false,
            breakdown: "device",
            filters: [],
            group: {key: "os", values: ["iOS", "Android"]},
            start_time: "2025-03-01T00:00:00Z",
            end_time: "2025-03-31T23:59:59Z"
        },
        {
            type: "line",
            unique_users: false,
            breakdown: "device",
            filters: [],
            group: {key: "os", values: ["iOS", "Android"]},
            start_time: "2025-03-01T00:00:00Z",
            end_time: "2025-03-31T23:59:59Z"
        }
    ],
];

export const widgetHeight = 300;
export const DashboardPage: React.FC = () => {
    const navigate = useNavigate();
    const { dashboardid } = useParams();

    const [dashboards, setDashboards] = useState({});
    useEffect(() => {
        authenticatedFetch(backendURL + "/getdashboards/" + dashboardid,
            {
                method: "GET",
            }
        ).then(res => {
            if (res.status === 401) {
                navigate("/signin");
            } else if (res.status != 200) {
                throw new Error("Problem with fetching dashboards");
            }
            return res.json()
        }
        ).then(data => {
            setDashboards(data);
        });
    }, []);

    const gridSpacing = 1.7;
    return (
        <Stack direction={"column"} spacing={gridSpacing} style={{
            width: "100%",
            paddingTop: theme.spacing(gridSpacing * 2),
            paddingLeft: theme.spacing(gridSpacing * 2),
            paddingRight: theme.spacing(gridSpacing),
            paddingBottom: theme.spacing(gridSpacing),
        }}>
            {example.map((row, rowIndex) => (
                <Stack
                    key={rowIndex}
                    direction={"row"}
                    spacing={gridSpacing}
                    height={widgetHeight}
                >
                    {
                        row.map((widget, index) => (
                            <WidgetContainer key={index} widget={widget} />
                        ))
                    }

                    < Button style={{
                        borderRadius: "8px",
                        width: 30,
                        height: "100%",
                        minWidth: 30,
                        padding: 0,
                        alignSelf: "stretch",
                    }}>
                        <AddRoundedIcon />
                    </Button>
                </Stack>
            ))
            }

            <Button style={{
                borderRadius: "8px",
                height: 30,
                width: `calc(100% - ${30 + gridSpacing}pt)`,
            }}>
                <AddRoundedIcon />
            </Button>
        </Stack >
    );
}