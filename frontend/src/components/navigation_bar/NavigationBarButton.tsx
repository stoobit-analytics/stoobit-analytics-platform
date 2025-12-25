import Button from "@mui/material/Button";
import theme from "../../theme";
import {ReactNode} from "react";

export default function NavigationBarButton({ children, onClick }: { children: ReactNode; onClick: () => void }) {

    return (
        <Button
            onClick={onClick}
            variant="text"
            size="small"
            disableRipple
            disableFocusRipple
            sx={{
                color: "black",
                "&:hover": {
                    backgroundColor: "transparent",
                    textDecoration: "none",
                    color: theme.palette.primary.main,
                },
                "&:focus": {
                    outline: `none`,
                },
            }}
        >
            {children}
        </Button>
    );
}
