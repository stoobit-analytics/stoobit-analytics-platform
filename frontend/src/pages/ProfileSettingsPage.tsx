import { useEffect, useState } from "react";
import SATextField from "../components/TextField";
import { backendURL } from "../utils/defaults";
import { authenticatedFetch } from "../utils/authentication";
import { Box, Button, Card, Stack, Typography } from "@mui/material";
import { useNavigate } from "react-router";
import DeleteAccountDialog from "../components/DialogDeleteAccount";
import {useAuth} from "../context/AuthContext";

const ProfileSettingsPage: React.FC = () => {

    let navigate = useNavigate();

    const [profile, setProfile] = useState({ "user": "", "email": "" });
    const [dialog, setDialog] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [err, setErr] = useState(false);
    const { setName } = useAuth();

    useEffect(() => {
        authenticatedFetch(backendURL + "/profile", {
            method: "GET"
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP Error. Status: ${response.status}`);
                }
                console.log(response);
                return response.json();
            })
            .then(data => {
                setProfile((data));
                console.log(data);
            })
            .catch(_ => {
                navigate("/signin");
            })
    }, []);

    const handleDelete = () => {
        setDeleting(true);
        authenticatedFetch(backendURL + "/deleteprofile",
            {
                method: "POST",
                credentials: 'include'
            }
        )
            .then(response => {
                if (response.ok) {
                    setDialog(false);
                    setDeleting(false);
                    navigate("/");
                } else {
                    setErr(true);
                    setDeleting(false);
                    console.log("err");
                }
            })
    };

    const handleLogout = () => {
        fetch(backendURL + "/signout", {
            method: "POST",
            credentials: "include",
        })
            .then(response => {
                if (response.ok) {
                    setName("");
                    navigate('/');
                } else {
                    console.error("Logout failed");
                }
            })
            .catch(error => {
                console.error("Error during logout:", error);
            });
    };

    return (
        <>
            <Card
                style={{ paddingTop: 130 }}
                sx={(theme) => ({
                    display: 'flex',
                    flexDirection: 'column',
                    alignSelf: 'center',
                    justifyContent: 'block',
                    padding: theme.spacing(4),
                    gap: theme.spacing(3),
                    margin: 'auto',
                    [theme.breakpoints.up('xs')]: {
                        maxWidth: '100%',
                    },
                    [theme.breakpoints.up('sm')]: {
                        maxWidth: '450px',
                    },
                    boxShadow: 0
                })}
            >
                <Typography align="center"
                    variant="h4"
                    component="h1"
                    fontWeight={600}
                    sx={{ margin: 1 }}>
                    Profile Settings
                </Typography>

                <SATextField
                    value={profile.user}
                    disabled={true}
                    id="name"
                    label="Name"
                    variant="outlined"
                />

                <SATextField
                    value={profile.email}
                    disabled={true}
                    id="email"
                    label="Email"
                    variant="outlined"
                />

                <Stack direction="row" alignItems="center" paddingTop="15px" height="45px">
                    <Button
                        onClick={() => setDialog(true)}
                        variant="contained"
                        disableElevation
                        color="error"
                        sx={{
                            height: 45,
                            borderRadius: 2.4,
                            px: 3,
                        }}
                    >
                        Delete Account
                    </Button>

                    <Box flexGrow={1} />

                    <Button
                        onClick={() => handleLogout()}
                        variant="outlined"
                        disableElevation
                        sx={{
                            height: 45,
                            borderRadius: 2.4,
                            px: 3,
                        }}
                    >
                        Sign Out
                    </Button>
                </Stack>
            </Card >
            <DeleteAccountDialog error={err} deleting={deleting} open={dialog} onClose={() => {
                setDialog(false);
                setDeleting(false);
                setErr(false);
            }} handleSubmit={handleDelete} />
        </>
    );
}


export default ProfileSettingsPage;

