import { styled } from '@mui/material/styles';
import Avatar from '@mui/material/Avatar';
import MuiDrawer, { drawerClasses } from '@mui/material/Drawer';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useNavigate } from 'react-router';
import {useMediaQuery} from '@mui/material';
import {DescriptionRounded, WorkRounded} from '@mui/icons-material';
import theme from "../../theme";
import MenuContent from "../ProjectsMenuContent";
import SelectContent from "../ProjectsSelectContent";
import OptionsMenu from "../ProjectsOptionsMenu";
import {SidenavLink} from "./SidenavLink";
import {SidenavLinkGroup} from "./SidenavLinkGroup";
import * as React from "react";
import {UserProfile} from "../../api/generated";


type SidebarProps = {
    user: UserProfile | null;
    open: boolean;
    setOpen: (o: boolean) => void;
    showProjectNav: boolean;
};

export default function Sidenav({ user, open, setOpen, showProjectNav }: SidebarProps) {

    let navigate = useNavigate();
    const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));


    return (
        <>
            <Drawer
                variant={!isSmallScreen ? "permanent" : "temporary"}
                onClose={() => setOpen(false)}
                anchor="left"
                open={open}
                onToggle={() => setOpen(!open)}
                sx={{
                    [`& .${drawerClasses.paper}`]: {
                        pt: '64px', // Wegen der NewNavigationBar
                        backgroundColor: 'background.paper',
                    },
                }}
            >

                {/* Default Links (mobile) */}
                { isSmallScreen && <>

                    <SidenavLinkGroup>
                        <SidenavLink
                            label="Projects"
                            selected={location.pathname === `/projects`}
                            icon={<WorkRounded />}
                            onClick={() => navigate("/projects")}
                        />
                        <SidenavLink
                            label="Documentation"
                            selected={location.pathname === `/documentation`}
                            icon={<DescriptionRounded  />}
                            onClick={() => navigate("/documentation")}
                        />
                    </SidenavLinkGroup>


                </> }



                {/* Project Links (mobile & desktop) */}
                { showProjectNav && <>

                    <Divider />

                    <Box
                        sx={{
                            display: 'flex',
                            mt: 'calc(var(--template-frame-height, 0px) + 4px)',
                            p: 1.5,
                        }}
                    >
                        <SelectContent />
                    </Box>

                    <Divider sx={{ marginLeft: '12px', marginRight: '12px' }} />

                    <Box
                        sx={{
                            overflow: 'auto',
                            display: 'flex',
                            flexDirection: 'column',
                        }}
                    >
                        <MenuContent />
                    </Box>
                </> }

                <Box flexGrow={1} />

                {/* User area / Logout (mobile) */}
                { user &&
                    <Box sx={{ display: { sm: 'none' } }}>
                        <Stack
                            direction="row"
                            sx={{
                                p: 2,
                                gap: 1,
                                alignItems: 'center',
                                borderTop: '1px solid',
                                borderColor: 'divider',
                            }}
                        >
                            <Avatar
                                onClick={() => {
                                    navigate("/profile");
                                }}
                                sizes="small"
                                alt={user.name}
                                src="/static/images/avatar/7.jpg"
                                sx={{
                                    width: 36,
                                    height: 36,
                                    backgroundColor: "secondary.main",
                                    color: "secondary.contrastText",
                                }}
                            />
                            <Box sx={{ mr: 'auto' }}>
                                <Typography variant="body2" sx={{ fontWeight: 500, lineHeight: '16px' }}>
                                    {user.name}
                                </Typography>
                                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                                    {user.email}
                                </Typography>
                            </Box>
                            <OptionsMenu />
                        </Stack>
                    </Box>
                }
            </Drawer>
        </>
    );
}

const drawerWidth = 260;
const Drawer = styled(MuiDrawer)({
    width: drawerWidth,
    flexShrink: 0,
    boxSizing: 'border-box',
    mt: 10,
    [`& .${drawerClasses.paper}`]: {
        width: drawerWidth,
        boxSizing: 'border-box',
    },
});

