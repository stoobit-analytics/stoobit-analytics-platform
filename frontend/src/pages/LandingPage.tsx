import { Box, Typography } from "@mui/material";
import NavigationBar from "../components/NavigationBar";

import BlurText from "../components/BlurText";
import { useEffect } from "react";
import checkIfSignedIn from "../utils/authentication";
import { useNavigate } from "react-router";

const LandingPage: React.FC = () => {
  let navigate = useNavigate();
  const handleAnimationComplete = () => {
    console.log('Animation completed!');
  };

  useEffect(() => {
    if (checkIfSignedIn()) {
      navigate("/projects");
    }
  }, []);

  return (
    <Box sx={{ height: "100vh", display: "flex", flexDirection: "column", p: 3, position: "relative" }}>

      <NavigationBar />
      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          p: 1,
          position: "relative", // Ensure content stays above background
          zIndex: 1,
        }}
      >
        <BlurText
          text="Build better apps with data."
          delay={150}
          animateBy="words"
          direction="top"
          onAnimationComplete={handleAnimationComplete}
          style={{
            fontSize: '80px',
            fontWeight: 800,
            fontFamily: `'Plus Jakarta Sans', sans-serif`,
            lineHeight: 1.2,
          }}
        />

      </Box>
    </Box>
  );
};

export default LandingPage;