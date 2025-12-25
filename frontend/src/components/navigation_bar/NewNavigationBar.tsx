import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Button from '@mui/material/Button';
import { useEffect } from 'react';
import { authenticatedFetch } from '../../utils/authentication';
import { useNavigate } from 'react-router';
import { backendURL } from '../../utils/defaults';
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
    const { name, setName } = useAuth();

    useEffect(() => {
        authenticatedFetch(backendURL + "/userdata")
            .then(r => {
                if (!r.ok) throw new Error("unauthenticated");
                return r.json();
            })
            .then(data => {
                setName(data.name);
            })
            .catch(() => {
                setName("");
            });
    }, []);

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
                    {name !== "" ? (
                        <NavigationBarAvatar name={name} />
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
                    {/*<Drawer*/}
                    {/*    anchor='left'*/}
                    {/*    sx={*/}
                    {/*        {*/}
                    {/*            display: {*/}
                    {/*                xs: 'inherit',*/}
                    {/*                sm: 'none'*/}
                    {/*            },*/}
                    {/*            '& .MuiDrawer-paper': {*/}
                    {/*                height: '100%',*/}
                    {/*                width: '100%',*/}
                    {/*            },*/}
                    {/*        }*/}
                    {/*    }*/}
                    {/*    open={open}*/}
                    {/*    onToggle={() => handleDrawerToggle}*/}
                    {/*>*/}
                    {/*    <Box*/}
                    {/*        sx={{*/}
                    {/*            display: 'flex',*/}
                    {/*            justifyContent: 'flex-end',*/}
                    {/*            p: 2,*/}
                    {/*        }}*/}
                    {/*    >*/}
                    {/*        <IconButton onClick={handleDrawerToggle}>*/}
                    {/*            <CloseRoundedIcon />*/}
                    {/*        </IconButton>*/}
                    {/*    </Box>*/}
                    {/*    <Stack>*/}
                    {/*        <Button*/}
                    {/*            onClick={() => {*/}
                    {/*                navigate('/projects');*/}
                    {/*            }}*/}
                    {/*            variant="text"*/}
                    {/*            size="large"*/}
                    {/*            disableRipple*/}
                    {/*            disableFocusRipple*/}
                    {/*            sx={{*/}
                    {/*                color: 'black',*/}
                    {/*                '&:hover': {*/}
                    {/*                    backgroundColor: 'transparent',*/}
                    {/*                    textDecoration: 'none',*/}
                    {/*                },*/}
                    {/*                '&:focus': {*/}
                    {/*                    outline: 'none',*/}
                    {/*                },*/}
                    {/*            }}*/}
                    {/*        >*/}
                    {/*            Projects*/}
                    {/*        </Button>*/}

                    {/*        <Button*/}
                    {/*            onClick={() => {*/}
                    {/*                navigate('/documentation');*/}
                    {/*            }}*/}
                    {/*            variant="text"*/}
                    {/*            size="large"*/}
                    {/*            disableRipple*/}
                    {/*            disableFocusRipple*/}
                    {/*            sx={{*/}
                    {/*                color: 'black',*/}
                    {/*                '&:hover': {*/}
                    {/*                    backgroundColor: 'transparent',*/}
                    {/*                    textDecoration: 'none',*/}
                    {/*                },*/}
                    {/*                '&:focus': {*/}
                    {/*                    outline: 'none',*/}
                    {/*                },*/}
                    {/*            }}*/}
                    {/*        >*/}
                    {/*            Documentation*/}
                    {/*        </Button>*/}
                    {/*    </Stack>*/}
                    {/*</Drawer>*/}
                </Box>
            </StyledToolbar>
        </AppBar>
    );
}
