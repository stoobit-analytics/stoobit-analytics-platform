import * as React from 'react';

import { useNavigate, useParams } from "react-router";
import { useEffect, useState } from 'react';
import { Button, Stack } from '@mui/material';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import { WidgetContainer } from '../../widgets/WidgetContainer';
import LoadingOverlay from '../../components/LoadingOverlay';
import NoWidgetsPlaceholder from '../../components/NoWidgetsPlaceholder';
import AddWidgetModal from '../../widgets/AddWidget/AddWidgetModal';
import {Heading} from "../../components/text/Heading";
import {
    getGetDashboardsIdWidgetsQueryKey,
    useGetDashboardsIdWidgets,
    usePostIdNewWidget,
    WidgetDto
} from "../../api/generated";
import {useQueryClient} from "@tanstack/react-query";

export const widgetHeight = 370;
export const DashboardPage: React.FC = () => {
    const navigate = useNavigate();
    const { dashboardid } = useParams();

    useEffect(() => {
        if (!dashboardid) {
            navigate("/error");
        }
    }, [dashboardid, navigate]);

    if (!dashboardid) return null;

    const queryParams = new URLSearchParams(location.search);
    const title = queryParams.get('title');

    const [selectedWidget, setSelectedWidget] = useState<WidgetDto | undefined>(undefined);

    const [openAddModal, setOpenAddModal] = useState(false);
    const queryClient = useQueryClient();

    function deleteWidget(rowIndex: number, columnIndex: number) {
        if (!widgets) return;
        const newWidgets = [...widgets];
        const row = [...newWidgets[rowIndex]];

        row.splice(columnIndex, 1);

        if (row.length === 0) {
            newWidgets.splice(rowIndex, 1);
        } else {
            newWidgets[rowIndex] = row;
        }

        newWidget({
            id: dashboardid ?? "",
            data: newWidgets,
        });

        return newWidgets;
    }

    const { data: widgets, isLoading: loading } = useGetDashboardsIdWidgets(dashboardid);
    const { mutate: newWidget } = usePostIdNewWidget({
        mutation: {
            onSuccess: () => {
                queryClient.removeQueries({queryKey: getGetDashboardsIdWidgetsQueryKey(dashboardid)})
            }
        }
    });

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

        <Heading title={title ?? ""} />

        {widgets?.length === 0 ? <NoWidgetsPlaceholder onClick={
            () => handleOpen(0, 0)
        } /> :
            <Stack direction={"column"} spacing={gridSpacing} style={{
                width: "100%",
            }}>

                {widgets?.map((row, rowIndex) => {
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
                        handleOpen(widgets?.length ?? 0, 0);
                    }}
                >
                    <AddRoundedIcon />
                </Button>
            </Stack >}

        <AddWidgetModal
            open={openAddModal}
            widgets={widgets ?? []}
            selectedWidget={selectedWidget}
            onClose={() => {
                setSelectedWidget(undefined);
                setOpenAddModal(false);
            }}
        />
    </>;
}