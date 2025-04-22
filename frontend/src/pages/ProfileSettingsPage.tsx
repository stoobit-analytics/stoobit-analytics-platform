import { useEffect, useState } from "react";
import AbsoluteCenter from "../components/AbsoluteCenter";
import SATextField from "../components/TextField";
import { backendURL } from "../utils/defaults";
import { authenticatedFetch } from "../utils/authentication";
import { Box, Button, Card, Typography } from "@mui/material";
import CenterHorizontally from "../components/CenterHorizontally";
import DeleteAccountDialog from "../components/DialogDeleteAccount";
import { useNavigate } from "react-router";

const ProfileSettingsPage: React.FC = () => {

    let navigate = useNavigate();

    const [profile, setProfile] = useState({"user": "", "email":""});
    const [error, setError] = useState(false);
    const [dialog, setDialog] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [err, setErr] = useState(false);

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
            setError(true);
          })
    }, []);

    const handleDelete = () => {
        setDeleting(true);
authenticatedFetch(backendURL + "/deleteprofile",
    {
        method : "POST",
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

    return (
        <>
        <CenterHorizontally>
        <Typography margin={"normal"} align="center" variant="h4" component="h1" fontWeight={500}>Hi, {profile.user}!</Typography>
        <SATextField value={profile.user} margin="dense" disabled={true}>
        </SATextField>
        <br/>
        <SATextField margin="dense" value={profile.email} disabled={true} />
        <br/>
        <SATextField type="password" margin="dense" value={"123456789"} disabled={true} />
        <CenterHorizontally>
            <Box sx={{mt: "0.75rem"}}>
        <Button variant="outlined" color="error" onClick={() => setDialog(true)}>Konto löschen</Button>
        </Box>
        </CenterHorizontally>
        <br/>
        {<DeleteAccountDialog error={err} deleting={deleting} open={dialog} onClose={()=>{setDialog(false);
            setDeleting(false);
            setErr(false);
        }} onSubmit={handleDelete}/>}
        </CenterHorizontally>
        </>
    );
}


export default ProfileSettingsPage;

