import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import {useNavigate} from "react-router";

export function NavigationBarCompanyLogo() {

    const navigate = useNavigate();

    return (
        <Button
            onClick={() => {
                navigate('/');
            }}
            disableRipple
            disableFocusRipple
            sx={{
                p: 0,
                minWidth: 0,
                backgroundColor: 'transparent',
                '&:hover': {
                    backgroundColor: 'transparent',
                },
                mr: 2,
            }}
        >
            <Box
                component="img"
                src="/Logo_V1.svg"
                alt="Firmenlogo"
                sx={{ height: 32 }}
            />
        </Button>
    )
}