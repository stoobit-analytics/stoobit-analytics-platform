import Button from "@mui/material/Button";
import {ReactNode} from "react";

export default function NavigationBarButton({ children, onClick }: { children: ReactNode; onClick: () => void }) {

    return (
        <Button
            color="inherit"
            variant="text"
            size="small"
            onClick={onClick}
        >
            {children}
        </Button>

    );
}
