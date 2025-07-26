import { Box } from "@mui/material";
import NavigationBar from "../components/NavigationBar";

import { useEffect } from "react";
import { authenticatedFetch } from "../utils/authentication";
import { useNavigate } from "react-router";
import { backendURL } from "../utils/defaults";

const LandingPage: React.FC = () => {
  let navigate = useNavigate();

  useEffect(() => {
    authenticatedFetch(backendURL + '/verify-token')
      .then((res) => {
        if (res.ok) {
          navigate("/projects");
        }
      })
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


      </Box>
    </Box>
  );
};

export default LandingPage;