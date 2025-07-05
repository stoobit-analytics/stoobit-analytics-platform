import React, { useEffect, useState } from 'react';
import { Modal, Fade, Stack, IconButton } from '@mui/material';
import { Widget } from '../../models/Widget';
import { MapChartContainer } from '../ChartContainer/MapChartContainer';
import { FullscreenExitRounded } from '@mui/icons-material';

interface MapChartFullscreenPreviewProps {
    open: boolean;
    onClose: () => void;
    widget: Widget
}

const MapChartFullscreenPreview: React.FC<MapChartFullscreenPreviewProps> = ({ open, onClose, widget }) => {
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

    return (
        <Modal
            open={open}
            onClose={onClose}
            closeAfterTransition
            slotProps={{ backdrop: { sx: { backgroundColor: 'transparent' } } }}
        >
            <Fade in={open}>
                <Stack
                    direction="column"
                    width="100%"
                    height="100%"
                    sx={{ position: 'relative' }}
                >
                    <IconButton
                        size="small"
                        onClick={() => { onClose() }}
                        sx={{
                            position: 'absolute',
                            top: 8,
                            left: 8,
                            width: 35,
                            height: 35,
                            bgcolor: "white",
                            zIndex: 10,
                            '&:hover': {
                                bgcolor: 'white',
                            },
                        }}
                    >
                        <FullscreenExitRounded />
                    </IconButton>

                    <MapChartContainer
                        widget={widget}
                        height={height}
                        onStatusChanged={() => { }}
                        onUpdateRetrigger={() => { }}
                        retrigger={false}
                    />
                </Stack>
            </Fade>
        </Modal>
    );
};

export default MapChartFullscreenPreview;
