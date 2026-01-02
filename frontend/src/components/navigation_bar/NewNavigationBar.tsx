import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import { useNavigate } from 'react-router';
import { IconButton } from '@mui/material';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import NavigationBarButton from "./NavigationBarButton";
import {useAuth} from "../../context/AuthContext";
import {NavigationBarAvatar} from "./NavigationBarAvatar";
import {NavigationBarCompanyLogo} from "./NavigationBarCompanyLogo";
import {ThemeToggle} from "../buttons/ThemeToggle";

const StyledToolbar = styled(Toolbar)(() => ({
    display: 'flex',
    justifyContent: 'space-between',
    flexShrink: 0,
    backdropFilter: 'blur(24px)',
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
                backgroundImage: 'none',
            }}
        >
            <StyledToolbar variant="dense" disableGutters>

                <Box sx={{ flexGrow: 1, display: 'flex' }}>
                    <IconButton
                        onClick={handleDrawerToggle}
                        sx={{ display: { xs: 'flex', sm: 'none' }, mr: '16px', color: 'primary.contrastText' }}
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

                <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', color: 'primary.contrastText' }}>
                    {isAuthenticated ? (<>
                            <ThemeToggle />
                            <NavigationBarAvatar />
                        </>
                    ) : (
                        <>
                            <ThemeToggle />
                            <NavigationBarButton onClick={() => { navigate('/register'); }} >
                                Register
                            </NavigationBarButton>
                            <NavigationBarButton onClick={() => { navigate('/signin'); }} >
                                Sign In
                            </NavigationBarButton>
                        </>
                    )}
                </Box>
            </StyledToolbar>
        </AppBar>
    );
}
