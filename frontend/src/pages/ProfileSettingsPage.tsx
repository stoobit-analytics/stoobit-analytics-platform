import { useState } from "react";
import SATextField from "../components/TextField";
import { Box, Stack } from "@mui/material";
import { useNavigate } from "react-router";
import DeleteAccountDialog from "../components/DialogDeleteAccount";
import {useAuth} from "../context/AuthContext";
import {SAButton} from "../components/buttons/SAButton";
import {Heading} from "../components/text/Heading";
import {useGetProfile, usePostDeleteprofile} from "../api/generated";
import LoadingOverlay from "../components/LoadingOverlay";

const ProfileSettingsPage: React.FC = () => {

    let navigate = useNavigate();

    const [dialog, setDialog] = useState(false);
    const { logout } = useAuth();

    const { data: profile, isLoading } = useGetProfile();

    const { mutate: deleteProfile, isPending: deleting, isError: err } = usePostDeleteprofile({
        mutation: {
            onSuccess: () => {
                logout();
                navigate("/");
            },
        }
    });

    const handleDelete = () => {
        deleteProfile();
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
            { isLoading && <LoadingOverlay/> }

            <Heading title="Profile Settings" subtitle="Update your personal information and account preferences" />

            <Stack spacing={3} sx={{ margin: "auto" }}>

                <SATextField
                    value={profile?.user}
                    disabled={true}
                    id="name"
                    label="Name"
                    variant="outlined"
                />

                <SATextField
                    value={profile?.email}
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
            </Stack>

            <DeleteAccountDialog error={err} deleting={deleting} open={dialog} onClose={() => {
                setDialog(false);
            }} handleSubmit={handleDelete} />
        </>
    );
}


export default ProfileSettingsPage;

