import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Button from '@mui/material/Button';
import { useEffect, useState } from 'react';
import { authenticatedFetch } from '../../utils/authentication';
import { useNavigate } from 'react-router';
import { backendURL } from '../../utils/defaults';
import { Avatar, Drawer, IconButton, Stack } from '@mui/material';
import theme from '../../theme';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import { CloseRounded } from '@mui/icons-material';
import NewNavigationBarButton from "./NewNavigationBarButton";
import {useAuth} from "../../context/AuthContext";

const StyledToolbar = styled(Toolbar)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexShrink: 0,
    backdropFilter: 'blur(24px)',
    borderColor: theme.palette.divider,
    backgroundColor: "#ebf1ff",
    boxShadow: '0 2px 6px rgba(14, 10, 10, 0.05)',
    padding: '20px 26px',
    height: '64px',
}));

export default function NewNavigationBar() {
    const navigate = useNavigate();
    const { name, setName } = useAuth();
    const [open, setOpen] = useState(false);

    const handleDrawerToggle = () => {
        setOpen(!open);
    };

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
                    }}
                >
                    <Box
                        component="img"
                        src="/Logo_V1.svg"
                        alt="Firmenlogo"
                        sx={{ height: 32, mr: 2 }}
                    />
                </Button>

                <Box sx={{ flexGrow: 1, display: { sm: 'flex', xs: 'none' }, alignItems: 'center' }}>

                    <NewNavigationBarButton
                        label={"Projects"}
                        onClick={() => {
                            navigate('/projects');
                        }}
                    />
                    <NewNavigationBarButton
                        label={"Documentation"}
                        onClick={() => {
                            navigate('/documentation');
                        }}
                    />
                </Box>
                <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                    {name !== "" ? (
                        <Button
                            onClick={() => {
                                navigate('/profile');
                            }}
                            sx={{
                                minWidth: 0,
                                padding: 0,
                                borderRadius: '50%',
                                backgroundColor: 'transparent',
                            }}
                        >
                            <Avatar
                                sizes="small"
                                alt={name}
                                src="/static/images/avatar/7.jpg"
                                sx={{
                                    width: 36,
                                    height: 36,
                                    backgroundColor: theme.palette.primary.main,
                                }}
                            />
                        </Button>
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
                    <Button
                        variant="text"
                        onClick={() => handleDrawerToggle()}
                        sx={{ color: 'white', display: { xs: 'flex', sm: 'none' } }}
                    >
                        <MenuRoundedIcon />
                    </Button>
                    <Drawer
                        anchor='right'
                        sx={
                            {
                                display: {
                                    xs: 'inherit',
                                    sm: 'none'
                                },
                                '& .MuiDrawer-paper': {
                                    height: '100%',
                                    width: '100%',
                                },
                            }
                        }
                        open={open}
                        onToggle={() => handleDrawerToggle}
                    >
                        <Box
                            sx={{
                                display: 'flex',
                                justifyContent: 'flex-end',
                                p: 2,
                            }}
                        >
                            <IconButton onClick={handleDrawerToggle}>
                                <CloseRounded />
                            </IconButton>
                        </Box>
                        <Stack>
                            <Button
                                onClick={() => {
                                    navigate('/projects');
                                }}
                                variant="text"
                                size="large"
                                disableRipple
                                disableFocusRipple
                                sx={{
                                    color: 'black',
                                    '&:hover': {
                                        backgroundColor: 'transparent',
                                        textDecoration: 'none',
                                    },
                                    '&:focus': {
                                        outline: 'none',
                                    },
                                }}
                            >
                                Projects
                            </Button>

                            <Button
                                onClick={() => {
                                    navigate('/documentation');
                                }}
                                variant="text"
                                size="large"
                                disableRipple
                                disableFocusRipple
                                sx={{
                                    color: 'black',
                                    '&:hover': {
                                        backgroundColor: 'transparent',
                                        textDecoration: 'none',
                                    },
                                    '&:focus': {
                                        outline: 'none',
                                    },
                                }}
                            >
                                Documentation
                            </Button>
                        </Stack>
                    </Drawer>
                </Box>
            </StyledToolbar>
        </AppBar>
    );
}
