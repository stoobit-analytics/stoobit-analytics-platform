import { Typography, Box } from "@mui/material";
import { ReactNode } from "react";

interface HeadingProps {
    title: string;
    subtitle?: string;
    children?: ReactNode;
}

export function Heading({title, subtitle, children}: HeadingProps) {
    return (
        <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box>
                <Typography variant="h4" component="h1" fontWeight={700}>
                    {title}
                </Typography>

                {subtitle && (
                    <Typography variant="subtitle1" color="text.secondary" sx={{ mt: 0.5 }}>
                        {subtitle}
                    </Typography>
                )}
            </Box>

            {children && (
                <Box>
                    {children}
                </Box>
            )}
        </Box>
    );
}