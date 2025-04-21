import { useEffect, useState } from "react";
import AbsoluteCenter from "../components/AbsoluteCenter";
import SATextField from "../components/TextField";
import { backendURL } from "../utils/defaults";
import { authenticatedFetch } from "../utils/authentication";
import { Card, Typography } from "@mui/material";
import CenterHorizontally from "../components/CenterHorizontally";

const ProfileSettingsPage: React.FC = () => {

    const [profile, setProfile] = useState({"user": "", "email":""});
    const [error, setError] = useState(false);
    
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
    }, [])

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
        </CenterHorizontally>
        </>
    );
}


export default ProfileSettingsPage;

