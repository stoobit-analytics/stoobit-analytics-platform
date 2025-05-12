import * as React from 'react';

import { useNavigate, useParams } from "react-router";
import { useEffect, useState } from 'react';
import { authenticatedFetch } from '../utils/authentication';
import { backendURL } from '../utils/defaults';
import { Widget } from '../models/Widget';
import { Stack } from '@mui/material';

import AddRoundedIcon from '@mui/icons-material/AddRounded';
import { WidgetContainer } from '../widgets/WidgetContainer';

const example: Widget[][] = [
    [
        {
            type: "bar_chart",
            unique_users: true,
            breakdown: "country",
            filters: [],
            start_time: "2025-05-01T00:00:00Z",
            end_time: "2025-05-07T23:59:59Z"
        },
        {
            type: "line_chart",
            unique_users: false,
            breakdown: "city",
            filters: [{ key: "os", values: ["iOS", "Android"] }],
            start_time: "2025-04-01T00:00:00Z",
            end_time: "2025-04-30T23:59:59Z"
        },
        {
            type: "pie_chart",
            unique_users: true,
            breakdown: "gender",
            filters: [{ key: "age", values: ["18-24", "25-34"] }],
            start_time: "2025-05-01T00:00:00Z",
            end_time: "2025-05-10T23:59:59Z"
        },
    ],
    [
        {
            type: "table",
            unique_users: false,
            breakdown: "device",
            filters: [],
            start_time: "2025-03-01T00:00:00Z",
            end_time: "2025-03-31T23:59:59Z"
        }
    ],
    [
        {
            type: "table",
            unique_users: false,
            breakdown: "device",
            filters: [],
            start_time: "2025-03-01T00:00:00Z",
            end_time: "2025-03-31T23:59:59Z"
        },
        {
            type: "table",
            unique_users: false,
            breakdown: "device",
            filters: [],
            start_time: "2025-03-01T00:00:00Z",
            end_time: "2025-03-31T23:59:59Z"
        }
    ],
];

const DashboardPage: React.FC = () => {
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
            padding: 26
        }}>
            {example.map((row, rowIndex) => (
                <Stack key={rowIndex} direction={"row"} spacing={gridSpacing}>
                    {
                        /*
                        <Box display="flex" justifyContent="center" alignItems="center">
                            <AddRoundedIcon />
                        </Box>
                        */
                    }

                    {row.map((widget, index) => (
                        <WidgetContainer key={index} widget={widget} />
                    ))}
                </Stack>
            ))}

            {
                /*
                <Box display="flex" justifyContent="center" alignItems="center">
                    <AddRoundedIcon />
                </Box>
                */
            }
        </Stack>
    );
}

export default DashboardPage;