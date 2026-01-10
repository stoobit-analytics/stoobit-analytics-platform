import { Box, Stack, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { authenticatedFetch } from "../../utils/authentication";
import { backendURL } from "../../utils/defaults";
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
                navigate("/signin");
            });
    }, [projectid]);

    return <Stack
        spacing={2}
        sx={{
            alignItems: 'center',
            mx: 3,
            pb: 5,
            mt: { xs: 8, md: 0 },
        }}
    >
        <Box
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
                   Pick a dashboard or create a new one.
                </Typography>
            </Box>
        </Box >
    </Stack >;
}

export default DashboardUndefinedPage;