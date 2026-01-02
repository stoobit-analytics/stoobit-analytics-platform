import { Box } from "@mui/material";
import {ReactNode} from "react";

export function FloatingActionButton({children, onClick}: {children: ReactNode, onClick: () => void}) {

    return (
        <Box
            sx={{
                p: 3,
                gap: 3,
                position: 'fixed',
                bottom: 32,
                right: 56,
                background: 'background.paper',
                color: 'text.primary',
                borderRadius: '50%',
                width: 56,
                height: 56,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
                transition: 'transform 0.2s ease, background-color 0.2s ease',
                '&:hover': {
                    transform: 'scale(1.1)',
                    background: 'primary.dark',
                }
            }}
            onClick={onClick}
        >
            {children}
        </Box>
    )
}