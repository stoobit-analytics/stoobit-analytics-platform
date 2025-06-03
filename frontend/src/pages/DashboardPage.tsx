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
import AddWidgetModal from '../widgets/AddWidgetModal';
import LoadingOverlay from '../components/LoadingOverlay';
import NoWidgetsPlaceholder from '../components/NoWidgetsPlaceholder';

export const widgetHeight = 330;
export const DashboardPage: React.FC = () => {
    const navigate = useNavigate();
    const { dashboardid } = useParams();

    const queryParams = new URLSearchParams(location.search);
    const title = queryParams.get('title');

    const [widgets, setWidgets] = useState<Widget[][]>([]);
    const [loading, setLoading] = useState(true);
    const [openAddModal, setOpenAddModal] = useState(false);

    const handleDelete = (row: number, column: number) => {
        const newWidgets = [...widgets];
        const newRow = [...newWidgets[row]];
        newRow.splice(column, 1);
        if (newRow.length === 0) {
            newWidgets.splice(row, 1);
        } else {
            newWidgets[row] = newRow;
        }
        authenticatedFetch(
            backendURL + "/" + dashboardid + "/" + "newWidget",
            {
                method: "POST",
                body: JSON.stringify(newWidgets)
            }
        ).then((res) => {
            if (res.status == 200) {
                setWidgets(newWidgets);
            }
        });
    };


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
    }, [dashboardid, openAddModal]);

    { /* Modal Handling */ }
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
                                <WidgetContainer onDeleteWidget={() => {
                                    handleDelete(rowIndex, columnIndex);
                                }} key={columnIndex} widget={widget} />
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

        <AddWidgetModal open={openAddModal} widgets={widgets} onClose={() => {
            setOpenAddModal(false);
        }} />
    </>;
}