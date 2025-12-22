import { styled } from '@mui/material/styles';
import Avatar from '@mui/material/Avatar';
import MuiDrawer, { drawerClasses } from '@mui/material/Drawer';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import SelectContent from './ProjectsSelectContent';
import MenuContent from './ProjectsMenuContent';
import OptionsMenu from './ProjectsOptionsMenu';
import theme from '../theme';
import { useNavigate } from 'react-router';
import { UserFields } from '../models/User';
import { IconButton, useMediaQuery } from '@mui/material';
import { CloseRounded } from '@mui/icons-material';


type SidebarProps = {
    user: Record<UserFields, string>;
    open: boolean;
    setOpen: (o: boolean) => void;
    
};

export default function Sidebar({ user, open, setOpen }: SidebarProps) {
    let navigate = useNavigate();
    const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
    return (
        <>
        <Drawer
            variant={!isSmallScreen ? "permanent" : "temporary"}
            onClose={() => setOpen(false)}
            anchor='left'
            open={open}
            onToggle={() => setOpen(!open)}
            sx={{
                [`& .${drawerClasses.paper}`]: {
                    pt: '64px', // Wegen der NewNavigationBar
                    backgroundColor: 'background.paper',
                },
            }}
        >
            {isSmallScreen &&
            <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'flex-end',
                  mt: 1,
                }}
              >
                <IconButton onClick={() => setOpen(false)}>
                  <CloseRounded />
                </IconButton>
              </Box>
            }
            <Box
                sx={{
                    display: 'flex',
                    mt: 'calc(var(--template-frame-height, 0px) + 4px)',
                    p: 1.5,
                }}
            >
                <SelectContent />
            </Box>
            <Divider />
            <Box
                sx={{
                    overflow: 'auto',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                }}
            >
                <MenuContent onSelected={() => setOpen(false)} />
            </Box>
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
                    setOpen(false);
                }}
                    sizes="small"
                    alt={user.name}
                    src="/static/images/avatar/7.jpg"
                    sx={{ width: 36, height: 36, backgroundColor: theme.palette.primary.main }}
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