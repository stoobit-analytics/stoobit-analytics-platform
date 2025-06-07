import * as React from 'react';

import { useNavigate, useParams } from "react-router";
import { useEffect, useState } from 'react';
import { authenticatedFetch } from '../utils/authentication';
import { backendURL } from '../utils/defaults';
import { Widget } from '../models/Widget';
import { Button, Stack, Typography } from '@mui/material';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import { WidgetContainer } from '../widgets/WidgetContainer';
import theme from '../theme';
import LoadingOverlay from '../components/LoadingOverlay';
import NoWidgetsPlaceholder from '../components/NoWidgetsPlaceholder';
import AddWidgetModal from '../widgets/AddWidget/AddWidgetModal';

export const widgetHeight = 370;
export const DashboardPage: React.FC = () => {
    const navigate = useNavigate();
    const { dashboardid } = useParams();

    const queryParams = new URLSearchParams(location.search);
    const title = queryParams.get('title');

    const [widgets, setWidgets] = useState<Widget[][]>([]);
    const [selectedWidget, setSelectedWidget] = useState<Widget | undefined>(undefined);

    const [loading, setLoading] = useState(true);
    const [openAddModal, setOpenAddModal] = useState(false);

    function deleteWidget(rowIndex: number, columnIndex: number) {
        setLoading(true);
        setWidgets(prevWidgets => {
            const newWidgets = [...prevWidgets];
            const row = [...newWidgets[rowIndex]];

            row.splice(columnIndex, 1);

            if (row.length === 0) {
                newWidgets.splice(rowIndex, 1);
            } else {
                newWidgets[rowIndex] = row;
            }

            authenticatedFetch(
                backendURL + "/" + dashboardid + "/" + "newWidget",
                {
                    method: "POST",
                    body: JSON.stringify(newWidgets),
                }
            ).then(res => {
                if (res.status === 200) {
                    setLoading(false);
                }
            });

            return newWidgets;
        });
    }

    useEffect(() => {
        window.scrollTo({ top: 0 });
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
    }, [dashboardid, openAddModal]);

    const handleOpen = (rowIndex: number, columnIndex: number) => {
        setOpenAddModal(true);
        navigate(`?rowIndex=${rowIndex}&columnIndex=${columnIndex}&title=${title}`);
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

    const gridSpacing = 1.7;
    return <>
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
                <Typography
                    variant="h4"
                    component="h1"
                    fontWeight={700}
                    sx={{ pb: 3, pt: 1 }}
                >
                    {title}
                </Typography>

                {widgets.map((row, rowIndex) => {
                    return (<Stack
                        key={rowIndex}
                        direction={"row"}
                        spacing={gridSpacing}
                        height={widgetHeight}
                    >
                        {
                            row.map((widget, columnIndex) => (
                                <WidgetContainer
                                    key={columnIndex}
                                    widget={widget}
                                    onDelete={() => {
                                        deleteWidget(rowIndex, columnIndex);
                                    }}
                                    onEdit={() => {
                                        setSelectedWidget(widget);
                                        handleOpen(rowIndex, columnIndex);
                                    }}
                                />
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
                    );
                })}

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

        <AddWidgetModal
            open={openAddModal}
            widgets={widgets}
            selectedWidget={selectedWidget}
            onClose={() => {
                setSelectedWidget(undefined);
                setOpenAddModal(false);
            }}
        />
    </>;
}