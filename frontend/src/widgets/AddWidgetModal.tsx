import React from 'react';
import { Box, Button, Modal, Fade, Stack } from '@mui/material';
import AddWidgetSidebar from './AddWidgetSidebar';

interface AddWidgetModalProps {
    open: boolean;
    onClose: () => void;
}

const AddWidgetModal: React.FC<AddWidgetModalProps> = ({ open, onClose }) => {
    const queryParams = new URLSearchParams(location.search);
    const rowIndex = queryParams.get('rowIndex');
    const columnIndex = queryParams.get('columnIndex');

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
                        top: 0,
                        left: 0,
                        width: '100vw',
                        height: '100vh',
                        bgcolor: 'white',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 1300,
                    }}
                >

                    <Stack
                        direction="column"
                        width="100%"
                        height="100%"
                        padding={3}
                    >


                        <Box flexGrow={1} />
                        <Stack direction="row" width="100%">
                            <Button
                                variant="outlined"
                                color="error"
                                disableElevation
                                onClick={() => onClose()}
                                sx={{ width: 87, height: 45, borderRadius: 2.4 }}
                            >
                                Cancel
                            </Button>
                            <Box flexGrow={1} />
                            <Button
                                variant="contained"
                                disableElevation
                                onClick={() => onClose()}
                                sx={{ width: 87, height: 45, borderRadius: 2.4 }}
                            >
                                Create
                            </Button>
                        </Stack>
                    </Stack>

                    <AddWidgetSidebar />
                </Box>
            </Fade>
        </Modal>
    );
};

export default AddWidgetModal;
