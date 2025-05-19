import React from 'react';
import { Box, Button, Modal, Fade } from '@mui/material';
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
                    <Button onClick={() => onClose()} variant="outlined">
                        Close
                    </Button>
                  
                  <AddWidgetSidebar />
                </Box>
            </Fade>
        </Modal>
    );
};

export default AddWidgetModal;
