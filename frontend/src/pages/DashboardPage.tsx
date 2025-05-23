import * as React from 'react';

import { useNavigate, useParams } from "react-router";
import { useEffect, useState } from 'react';
import { authenticatedFetch } from '../utils/authentication';
import { backendURL } from '../utils/defaults';
import { Widget } from '../models/Widget';
import { Button, Stack } from '@mui/material';

import AddRoundedIcon from '@mui/icons-material/AddRounded';
import { WidgetContainer } from '../widgets/WidgetContainer';
import theme from '../theme';
import AddWidgetModal from '../widgets/AddWidgetModal';
import LoadingOverlay from '../components/LoadingOverlay';
import NoWidgetsPlaceholder from '../components/NoWidgetsPlaceholder';

export const widgetHeight = 300;
export const DashboardPage: React.FC = () => {
    const navigate = useNavigate();
    const { dashboardid } = useParams();

    const [widgets, setWidgets] = useState<Widget[][]>([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        setLoading(true);

        authenticatedFetch(backendURL + `/dashboards/${dashboardid}/widgets`)
            .then(result => {
                if (result.status === 401) {
                    navigate("/signin");
                }
                return result.json()
            }
            ).then(data => {
                setWidgets(data);
                setLoading(false);
            });
    }, [dashboardid]);

    { /* Modal Handling */ }
    const [openAddModal, setOpenAddModal] = useState(false);
    const handleOpen = (rowIndex: number, columnIndex: number) => {
        setOpenAddModal(true);
        navigate(`?rowIndex=${rowIndex}&columnIndex=${columnIndex}`);
    };
    useEffect(() => {
        const handlePopState = () => {
            setOpenAddModal(false);
        };

        window.addEventListener('popstate', handlePopState);
        return () => {
            window.removeEventListener('popstate', handlePopState);
        };
    }, []);
    { /*  */ }

    const gridSpacing = 1.7;
    return <>
    <WidgetContainer key={500} widget={{
                    project_id: "269c24a5-2af0-4174-88f7-e061d6faf037",
                    end_time: "2025-05-21T21:22:21Z",
                    start_time: "2025-05-01T21:22:21Z",
                    title: "Test",
                    description: "Test",
                    type: "pie",
                    unique_users: false,
                    breakdown: "name",
                    group: undefined,
                    filters: [
                        {
                            key: "name",
                            values: ["App Crash"]
                        }
                    ]
                }}/>
        {loading && <LoadingOverlay showSidebar={true} />}
        {widgets.length === 0 ? <NoWidgetsPlaceholder onClick={
            () => handleOpen(0, 0)
        } /> :
            <Stack direction={"column"} spacing={gridSpacing} style={{
                width: "100%",
                paddingTop: theme.spacing(gridSpacing * 2),
                paddingLeft: theme.spacing(gridSpacing * 2),
                paddingRight: theme.spacing(gridSpacing),
                paddingBottom: theme.spacing(gridSpacing),
            }}>

                {widgets.map((row, rowIndex) => (
                    <Stack
                        key={rowIndex}
                        direction={"row"}
                        spacing={gridSpacing}
                        height={widgetHeight}
                    >
                        {
                            row.map((widget, columnIndex) => (
                                <WidgetContainer key={columnIndex} widget={widget} />
                            ))
                        }

                        <Button
                            style={{
                                borderRadius: "8px",
                                width: 30,
                                height: "100%",
                                minWidth: 30,
                                padding: 0,
                                alignSelf: "stretch",
                            }}
                            onClick={() => {
                                handleOpen(rowIndex, row.length);
                            }}
                        >
                            <AddRoundedIcon />
                        </Button>
                    </Stack>
                ))}

                <Button
                    style={{
                        borderRadius: "8px",
                        height: 30,
                        width: `calc(100% - ${30 + gridSpacing}pt)`,
                    }}
                    onClick={() => {
                        handleOpen(widgets.length, 0);
                    }}
                >
                    <AddRoundedIcon />
                </Button>
            </Stack >}

        <AddWidgetModal open={openAddModal} onClose={() => {
            setOpenAddModal(false);
        }} />
    </>;
}