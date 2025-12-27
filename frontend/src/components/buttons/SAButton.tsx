import {Button, SxProps} from "@mui/material";
import React, {ReactNode} from "react";

type SAButtonProps = {
    children: ReactNode;
    variant: "outlined" | "contained" | "text";
    type?: string;
    disabled?: boolean;
    color?: "inherit" | "primary" | "secondary" | "success" | "error" | "info" | "warning";
    sx?: SxProps;
    component?: any;
    onClick?: () => void;
}

export function SAButton({children, color, disabled = false, variant, type, sx, component, onClick}: SAButtonProps) {

    const textBtn = variant === "text";

    return (
        <Button
            disableElevation
            disableRipple={textBtn}
            component={component}
            color={color}
            variant={variant}
            type={type}
            disabled={disabled}
            onClick={onClick}
            sx={{
                borderRadius: 2.4,

                ...(!textBtn && {
                    height: 45,
                }),

                ...(textBtn && {
                    p: 0,
                    textTransform: 'none',
                    fontWeight: 600,
                    fontSize: "0.9rem",
                    color: "primary.main",
                    '&:hover': {
                        backgroundColor: "transparent",
                        textDecoration: "underline",
                    },
                }),

                ...sx,
            }}
        >
            { children }
        </Button>
    );
}