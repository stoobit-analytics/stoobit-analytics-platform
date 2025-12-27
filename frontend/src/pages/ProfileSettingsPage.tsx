import { useEffect, useState } from "react";
import SATextField from "../components/TextField";
import { backendURL } from "../utils/defaults";
import { authenticatedFetch } from "../utils/authentication";
import { Box, Stack } from "@mui/material";
import { useNavigate } from "react-router";
import DeleteAccountDialog from "../components/DialogDeleteAccount";
import {useAuth} from "../context/AuthContext";
import {SAButton} from "../components/buttons/SAButton";
import {Heading} from "../components/text/Heading";

const ProfileSettingsPage: React.FC = () => {

    let navigate = useNavigate();

    const [profile, setProfile] = useState({ "user": "", "email": "" });
    const [dialog, setDialog] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [err, setErr] = useState(false);
    const { logout } = useAuth();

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

    const handleLogout = async () => {
        try {
            logout();
            navigate('/');
        } catch (err) {
            console.error("Logout failed", err);
        }
    };

    return (
        <>

            <Heading title="Profile Settings" subtitle="Update your personal information and account preferences" />

            <Stack spacing={3} sx={{ margin: "auto" }}>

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

                    <SAButton
                        variant="contained"
                        color="error"
                        sx={{
                            flexGrow: 1,
                        }}
                        onClick={() => setDialog(true)}
                    >
                        Delete Account
                    </SAButton>

                    <Box flexGrow={2} />


                    <SAButton
                        variant="outlined"
                        onClick={() => handleLogout()}
                        sx={{
                            flexGrow: 1,
                        }}
                    >
                        Sign Out
                    </SAButton>
                </Stack>
            </Stack >

            <DeleteAccountDialog error={err} deleting={deleting} open={dialog} onClose={() => {
                setDialog(false);
                setDeleting(false);
                setErr(false);
            }} handleSubmit={handleDelete} />
        </>
    );
}


export default ProfileSettingsPage;

