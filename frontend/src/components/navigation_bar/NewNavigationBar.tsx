import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Button from '@mui/material/Button';
import { useNavigate } from 'react-router';
import { IconButton } from '@mui/material';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import NavigationBarButton from "./NavigationBarButton";
import {useAuth} from "../../context/AuthContext";
import {NavigationBarAvatar} from "./NavigationBarAvatar";
import {NavigationBarCompanyLogo} from "./NavigationBarCompanyLogo";

const StyledToolbar = styled(Toolbar)(({ theme }) => ({
    display: 'flex',
    justifyContent: 'space-between',
    flexShrink: 0,
    backdropFilter: 'blur(24px)',
    borderColor: theme.palette.divider,
    backgroundColor: "#ebf1ff",
    boxShadow: '0 2px 6px rgba(14, 10, 10, 0.05)',
    padding: '20px 26px',
    height: '64px',
}));

export default function NewNavigationBar({open, handleDrawerToggle} : {open: boolean, handleDrawerToggle: () => void}) {

    const navigate = useNavigate();
    const { isAuthenticated } = useAuth();

    return (
        <AppBar
            position="sticky"
            enableColorOnDark
            sx={{
                boxShadow: 0,
                bgcolor: 'transparent',
                backgroundImage: 'none',
            }}
        >
            <StyledToolbar variant="dense" disableGutters>

                <Box sx={{ flexGrow: 1, display: 'flex' }}>
                    <IconButton
                        onClick={handleDrawerToggle}
                        sx={{ color: 'white', display: { xs: 'flex', sm: 'none' }, mr: '16px' }}
                    >
                        { open ? <CloseRoundedIcon /> : <MenuRoundedIcon /> }
                    </IconButton>

                    <NavigationBarCompanyLogo />

                    <Box sx={{ display: { sm: 'flex', xs: 'none' }, alignItems: 'center' }}>

                        <NavigationBarButton onClick={() => { navigate('/projects'); }}>
                            Projects
                        </NavigationBarButton>
                        <NavigationBarButton onClick={() => { navigate('/documentation'); }}>
                            Documentation
                        </NavigationBarButton>

                    </Box>
                </Box>

                <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                    {isAuthenticated ? (
                        <NavigationBarAvatar />
                    ) : (
                        <>
                            <Button
                                color="primary"
                                variant="text"
                                size="small"
                                onClick={() => {
                                    navigate('/register');
                                }}
                            >
                                Register
                            </Button>
                            <Button
                                color="primary"
                                variant="text"
                                size="small"
                                onClick={() => {
                                    navigate('/signin');
                                }}
                            >
                                Sign In
                            </Button>
                        </>
                    )}
                </Box>
            </StyledToolbar>
        </AppBar>
    );
}
