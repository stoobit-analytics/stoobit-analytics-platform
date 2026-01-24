import {Button, SxProps} from "@mui/material";
import React, {MouseEventHandler, ReactNode} from "react";
import {OverridableStringUnion} from "@mui/types";
import {ButtonPropsSizeOverrides} from "@mui/material/esm/Button/Button";

type SAButtonProps = {
    children: ReactNode;
    size?: 'small' | 'medium' | 'large';
    variant: "outlined" | "contained" | "text";
    type?: string;
    disabled?: boolean;
    color?: "inherit" | "primary" | "secondary" | "success" | "error" | "info" | "warning";
    sx?: SxProps;
    startIcon?: React.ReactNode;
    component?: any;
    onClick?: MouseEventHandler | undefined;
}

export function SAButton({children, color, disabled = false, size = "large", variant, type, sx, startIcon, component, onClick}: SAButtonProps) {

    const textBtn = variant === "text";

    return (
        <Button
            disableElevation
            disableRipple={textBtn}
            component={component}
            color={color}
            size={size}
            variant={variant}
            type={type}
            disabled={disabled}
            onClick={onClick}
            startIcon={startIcon}
            sx={{
                borderRadius: 2.4,

                // ...(!textBtn && {
                //     height: 45,
                // }),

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