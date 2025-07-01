import React, { useEffect, useState } from 'react';
import AddWidgetSidebar from './AddWidgetSidebar';
import { Box, Button, Modal, Fade, Stack } from '@mui/material';
import { LineChartContainer } from '../ChartContainer/LineChartContainer';
import { BarChartContainer } from '../ChartContainer/BarChartContainer';
import { PieChartContainer } from '../ChartContainer/PieChartContainer';
import { TimeRangeSelector } from './TimeRangeSelector';
import { useParams } from 'react-router';
import { authenticatedFetch } from '../../utils/authentication';
import { backendURL } from '../../utils/defaults';
import { Widget } from '../../models/Widget';
import { MapChartContainerPreview } from '../ChartPreviews/MapChartContainerPreview';
import { NumberChartContainer } from '../ChartContainer/NumberChartContainer';

interface AddWidgetModalProps {
    open: boolean;
    onClose: () => void;

    widgets: Widget[][]
    selectedWidget: Widget | undefined
}

const AddWidgetModal: React.FC<AddWidgetModalProps> = ({ open, onClose, widgets, selectedWidget }) => {
    const queryParams = new URLSearchParams(location.search);
    const { dashboardid } = useParams();

    const rowIndex = Number(queryParams.get('rowIndex'));
    const columnIndex = Number(queryParams.get('columnIndex'));

    const [widget, setWidget] = useState<Widget>({
        title: "", description: "", type: "line",
        unique_users: false, breakdown: "",
        filters: [],
        group: {
            key: "",
            values: []
        },
        start_time: "7D", end_time: "now",
    });

    useEffect(() => {
        if (selectedWidget !== undefined) {
            setWidget(selectedWidget);
        }
    }, [selectedWidget])

    const [height, setHeight] = useState<number>(0);
    useEffect(() => {
        const updateHeight = () => {
            const screenHeight = window.innerHeight;
            setHeight(screenHeight * 0.6);
        };

        updateHeight();
        window.addEventListener('resize', updateHeight);
        return () => window.removeEventListener('resize', updateHeight);
    }, []);

    function updateWidgets() {
        if (selectedWidget === undefined) {
            if (widgets.length === rowIndex) {
                widgets.push([widget]);
            } else {
                widgets[rowIndex].splice(columnIndex, 0, widget);
            }
        } else {
            widgets[rowIndex][columnIndex] = widget;
        }

        authenticatedFetch(
            backendURL + "/" + dashboardid + "/" + "newWidget",
            {
                method: "POST",
                body: JSON.stringify(widgets)
            }
        ).then((res) => {
            if (res.status == 200) {
                onClose();
                reset();
            }
        });
    }

    function cancel() {
        onClose();
        reset();
    }

    function reset() {
        setWidget({
            title: "", description: "", type: "line",
            unique_users: false, breakdown: "",
            filters: [],
            group: {
                key: "",
                values: []
            },
            start_time: "7D", end_time: "now",
        })
    }

    return (
        <Modal
            open={open}
            onClose={() => onClose}
            closeAfterTransition
            slotProps={{ backdrop: { sx: { backgroundColor: 'transparent' } } }}
        >
            <Fade in={open}>
                <Box
                    sx={{
                        position: 'fixed',
                        top: 0, left: 0, zIndex: 1300,
                        width: '100vw', height: '100vh',
                        bgcolor: 'white', display: 'flex',
                        alignItems: 'center', justifyContent: 'center',
                    }}
                >

                    <Stack
                        direction="column"
                        width="100%"
                        height="100%"
                        padding={3}
                    >
                        <TimeRangeSelector
                            widget={selectedWidget}
                            onChange={(start, end) => {
                                setWidget({
                                    ...widget,
                                    start_time: start,
                                    end_time: end
                                });
                            }}
                        />

                        <Box flexGrow={1} />

                        {(() => {
                            if (widget.type === "line" || widget.type === "stackedline") {
                                return <LineChartContainer
                                    widget={widget}
                                    height={height}
                                    onStatusChanged={() => { }}
                                    onUpdateRetrigger={() => { }}
                                    retrigger={false}
                                />
                            } else if (widget.type === "bar") {
                                return <BarChartContainer
                                    widget={widget}
                                    height={height}
                                    onStatusChanged={() => { }}
                                    onUpdateRetrigger={() => { }}
                                    retrigger={false}
                                />
                            } else if (widget.type === "pie") {
                                return <PieChartContainer
                                    widget={widget}
                                    height={height}
                                    onStatusChanged={() => { }}
                                    onUpdateRetrigger={() => { }}
                                    retrigger={false}
                                />
                            } else if (widget.type === "map") {
                                return <MapChartContainerPreview
                                    widget={widget}
                                    height={height}
                                />
                            } else if (widget.type === "number") {
                                return <NumberChartContainer
                                    widget={widget}
                                    height={height}
                                    onStatusChanged={() => { }}
                                    onUpdateRetrigger={() => { }}
                                    retrigger={false}
                                />
                            }
                        })()}

                        <Box flexGrow={1} />
                        <Stack direction="row" width="100%">
                            <Button
                                variant="outlined"
                                disableElevation
                                onClick={() => cancel()}
                                sx={{ width: 87, height: 45, borderRadius: 2.4 }}
                            >
                                Cancel
                            </Button>
                            <Box flexGrow={1} />
                            <Button
                                variant="contained"
                                disableElevation
                                onClick={() => updateWidgets()}
                                sx={{ width: 87, height: 45, borderRadius: 2.4 }}
                                disabled={
                                    (
                                        widget.title === ""
                                    ) ||
                                    (
                                        (
                                            widget.breakdown === "" ||
                                            widget.breakdown === "custom" ||
                                            widget.breakdown === "default"
                                        ) && widget.type !== "number"
                                    ) ||
                                    (
                                        (
                                            widget.filters.length === 0
                                        ) && widget.type === "number"
                                    )
                                }
                            >
                                {selectedWidget === undefined ? "Create" : "Edit"}
                            </Button>
                        </Stack>
                    </Stack>

                    <AddWidgetSidebar
                        widget={widget}
                        setWidget={setWidget}
                    />
                </Box>
            </Fade>
        </Modal>
    );
};

export default AddWidgetModal;
