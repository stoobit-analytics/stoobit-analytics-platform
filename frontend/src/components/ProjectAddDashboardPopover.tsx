import React from 'react';
import { Popover, PopoverProps, Box } from '@mui/material';

interface CenterSheetProps extends Omit<PopoverProps, 'anchorReference' | 'anchorPosition'> {
    open: boolean;
    onClose: () => void;
    width?: number | string;
}

export default function AddDashboardSheet({
    open,
    onClose,
    width = 400,
    ...rest
}: CenterSheetProps) {
    return (
        <Popover
            open={open}
            onClose={onClose}
            anchorReference="anchorPosition"
            anchorPosition={{ top: window.innerHeight / 2, left: window.innerWidth / 2 }}
            anchorOrigin={{ vertical: 'center', horizontal: 'center' }}
            transformOrigin={{ vertical: 'center', horizontal: 'center' }}
            sx={{
                '& .MuiPaper-root': {
                    borderRadius: 3,
                    padding: 3,
                    width,
                    maxWidth: '90vw',
                    textAlign: 'center',
                    boxShadow: '0 2px 6px rgba(0, 0, 0, 0.1)', 
                },
            }}
            {...rest}
        >
            <Box>
                
            </Box>
        </Popover>
    );
}