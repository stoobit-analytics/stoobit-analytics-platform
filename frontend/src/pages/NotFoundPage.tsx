import { Box, Typography } from '@mui/material';
import { useNavigate } from 'react-router';
import {SAButton} from "../components/buttons/SAButton";

const NotFoundPage = () => {
    const navigate = useNavigate();

    return (
        <>
            <Box
                display="flex"
                flexDirection="column"
                justifyContent="center"
                alignItems="center"
                textAlign="center"
                paddingTop={7}
            >
                <Typography variant="h1" fontWeight={700} fontSize="10rem">
                    404
                </Typography>
                <SAButton
                    variant="outlined"
                    onClick={() => { navigate("/"); }}
                    sx={{ px: 5, }}
                >
                    Go home
                </SAButton>
            </Box>
        </>
    );
};

export default NotFoundPage;
