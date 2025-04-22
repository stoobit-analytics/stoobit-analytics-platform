import { Box, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router';
import NavigationBar from '../components/NavigationBar';

const NotFoundPage = () => {
    const navigate = useNavigate();

    return (
        <>
            <Box
                height="100vh"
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
                <Button
                    variant="outlined"
                    color="primary"
                    onClick={() => {
                        navigate("/")
                    }}
                    sx={{
                        height: 45,
                        borderRadius: 2.4,
                        px: 5,
                    }}
                >
                   Go Home
                </Button>
            </Box>
            <NavigationBar />
        </>
    );
};

export default NotFoundPage;
