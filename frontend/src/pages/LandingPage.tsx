import { Box, Typography } from "@mui/material";
import NavigationBar from "../components/NavigationBar";

const LandingPage: React.FC = () => {
  return (
    <Box sx={{ height: "100vh", display: "flex", flexDirection: "column", p: 3 }}>
      <NavigationBar />
      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          p: 2,
        }}
      >
        <Typography
          sx={{
            fontSize: { xs: "48px", sm: "60px", md: "80px" },
            fontWeight: 800,
            lineHeight: 1.2,
            mb: 2,
          }}
        >
          Build better apps with data.
        </Typography>
      </Box>
    </Box>
  );
};

export default LandingPage;
