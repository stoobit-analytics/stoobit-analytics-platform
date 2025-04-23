import { Box, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { authenticatedFetch } from "../utils/authentication";
import { backendURL } from "../utils/defaults";
import { useParams } from "react-router";

const DashboardUndefinedPage: React.FC = () => {
    const { projectid } = useParams();
    const [title, setTitle] = useState("");

    useEffect(() => {
        authenticatedFetch(backendURL + `/project/title/${projectid}`)
            .then(response => {
                if (response.status === 401) {
                    throw new Error("unauthorized");
                }
                return response.json();
            })
            .then(data => {
                setTitle(data.title);
            })
            .catch(error => {
                
            });
    }, [projectid]);

    return <Box
        sx={{
            position: 'absolute',
            top: '50%',
            transform: 'translateY(-50%)',
            textAlign: 'center',
        }}
    >
        <Box textAlign="center">
            <Typography variant="h4">Welcome to {title}</Typography>
            <Typography color="textSecondary">
                Select a dashboard to get started.
            </Typography>
        </Box>
    </Box >;
}

export default DashboardUndefinedPage;