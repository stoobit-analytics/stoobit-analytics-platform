import Button from "@mui/material/Button";
import theme from "../../theme";

export default function NewNavigationBarButton({ label, onClick }: { label: string; onClick: () => void }) {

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
            {label}
        </Button>
    );
}
