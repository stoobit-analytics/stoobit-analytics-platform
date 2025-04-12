import { useEffect, useState } from "react";
import AbsoluteCenter from "../components/AbsoluteCenter";
import SATextField from "../components/TextField";
import { backendURL } from "../utils/defaults";
import { authenticatedFetch } from "../utils/authentication";
import { Card } from "@mui/material";

const ProfileSettingsPage: React.FC = () => {

    const [profile, setProfile] = useState({});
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
            setProfile(data);
            console.log(data);
            })
        .catch(_ => {
            setError(true);
          })
    }, [])

    return (
        <>
        <AbsoluteCenter>
        <SATextField value={profile.user}>
        </SATextField>
        </AbsoluteCenter>
        </>
    );
}


export default ProfileSettingsPage;

