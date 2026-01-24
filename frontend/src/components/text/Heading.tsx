import { Typography, Box } from "@mui/material";
import { ReactNode } from "react";

interface HeadingProps {
    title: string;
    subtitle?: string;
    children?: ReactNode;
}

export function Heading({title, subtitle, children}: HeadingProps) {
    return (
        <Box
            sx={{
                mb: 3,
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                justifyContent: "space-between",
                alignItems: { xs: "flex-start", sm: "center" },
                gap: 2,
            }}
        >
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
                <Box
                    sx={{
                        display: 'flex',
                        gap: 2,
                    }}
                >
                    {children}
                </Box>
            )}
        </Box>
    );
}