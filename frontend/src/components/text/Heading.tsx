import { Typography, Box } from "@mui/material";
import React from "react";

interface HeadingProps {
    title: string;
    subtitle?: string;
}

export function Heading({title, subtitle}: HeadingProps) {
    return (
        <Box sx={{ mb: 3 }}>
            <Typography
                variant="h4"
                component="h1"
                fontWeight={700}
            >
                {title}
            </Typography>

            {subtitle && (
                <Typography
                    variant="subtitle1"
                    color="text.secondary"
                    sx={{ mt: 0.5 }}
                >
                    {subtitle}
                </Typography>
            )}
        </Box>
    );
}