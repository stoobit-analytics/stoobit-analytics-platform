import { Box, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { authenticatedFetch } from "../utils/authentication";
import { backendURL } from "../utils/defaults";
import { useNavigate, useParams } from "react-router";

const DashboardUndefinedPage: React.FC = () => {
    const navigate = useNavigate();

    const { projectid } = useParams();
    const [name, setName] = useState("");

    useEffect(() => {
        authenticatedFetch(backendURL + `/project/data/${projectid}`)
            .then(response => {
                if (response.status === 401) {
                    throw new Error("unauthorized");
                }
                return response.json();
            })
            .then(data => {
                setName(data.name);
            })
            .catch(_ => {
                navigate("/projects");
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
            <Typography variant="h4">Welcome to {name}</Typography>
            <Typography color="textSecondary">
                Select a dashboard to get started.
            </Typography>
        </Box>
    </Box >;
}

export default DashboardUndefinedPage;