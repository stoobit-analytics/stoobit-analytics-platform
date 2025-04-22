import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import { useEffect, useState } from 'react';
import { authenticatedFetch } from '../utils/authentication';
import { useNavigate } from 'react-router';
import { backendURL } from '../utils/defaults';
import { Avatar, Typography } from '@mui/material';
import theme from '../theme';

const StyledToolbar = styled(Toolbar)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  flexShrink: 0,
  borderRadius: `18px`,
  backdropFilter: 'blur(24px)',
  border: '1px solid',
  borderColor: theme.palette.divider,
  backgroundColor: "white",
  boxShadow: '0 2px 6px rgba(14, 10, 10, 0.05)',
  padding: '13px 13px',
}));

type UserFields = "name" | "email";

export default function NavigationBar() {
  const navigate = useNavigate();

  const [user, setUser] = useState<Record<UserFields, string>>({
    name: "",
    email: "",
  });

  useEffect(() => {
    authenticatedFetch(backendURL + "/userdata")
      .then(response => {
        if (response.status === 401) {
          throw new Error("unauthorized");
        }
        return response.json();
      })
      .then(data => {
        setUser({
          name: data.name,
          email: data.email,
        });
      })
      .catch(error => {
        if (error.message === "unauthorized") {
        }
      });
  }, []);

  return (
    <AppBar
      position="fixed"
      enableColorOnDark
      sx={{
        boxShadow: 0,
        bgcolor: 'transparent',
        backgroundImage: 'none',
        mt: 'calc(var(--template-frame-height, 0px) + 28px)',
      }}
    >
      <Container maxWidth="lg">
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

          <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center' }}>
            <Button
              onClick={() => {
                navigate('/projects');
              }}
              variant="text"
              size="small"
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
              Home
            </Button>

            <Button
              onClick={() => {
                navigate('/documentation');
              }}
              variant="text"
              size="small"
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
          </Box>
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            {user.name !== "" ? (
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
                  alt={user.name}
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
          </Box>
        </StyledToolbar>
      </Container>
    </AppBar>
  );
}
