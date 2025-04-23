import { Box, Typography } from "@mui/material";

const DashboardUndefinedPage: React.FC = () => {
    return <Box
        sx={{
            position: 'absolute',
            top: '50%',
            transform: 'translateY(-50%)',
            textAlign: 'center',
        }}
    >
        <Box textAlign="center">
            <Typography variant="h4">Welcome to Vitality Pro</Typography>
            <Typography color="textSecondary">
                Select a dashboard to get started.
            </Typography>
        </Box>
    </Box >;
}

export default DashboardUndefinedPage;