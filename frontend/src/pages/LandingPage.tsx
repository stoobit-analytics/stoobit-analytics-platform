import { Box, Typography, styled } from "@mui/material";
import { NavLink } from "react-router";
import { useNavigate } from "react-router";

const LogoWrapper = styled(Box)(({ theme }) => ({
  position: "absolute",
  top: 16,
  left: 16,
  display: "flex",
  alignItems: "center",
  padding: theme.spacing(3),
  zIndex: 10,
  '& img': {
    transition: 'transform 0.2s ease',
    cursor: 'pointer',
    '&:hover': {
      transform: 'scale(1.1)',
    }
  }
}));

const LandingPage: React.FC = () => {
  let navigate = useNavigate();
  return (

    <Box sx={{ height: "80vh", display: "flex", flexDirection: "column", p: 3 }}>
      {/* Logo section */}
      <LogoWrapper sx={{
        position: "absolute",
          top: 16,
          left: 16,
          display: "flex",
          alignItems: "center",
          width: "40px", height: "auto",
          p: 3}}>
        <img
          src="Logo_V1.svg"
          alt="Logo"
          style={{ width: "40px", height: "auto" }}
          onClick={() => {
            navigate("/projects")
          }}
        />
      </LogoWrapper>
      {/* Navigation links */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          p: 3,
          gap: 3,
          alignItems: "center",
        }}
      >
        <NavLink to="/signin" style={{ textDecoration: "none" }}>
          <Typography sx={{ color: "text.primary", fontWeight: 600, fontSize: "16px" }}>
            Login
          </Typography>
        </NavLink>
        <NavLink to="/register" style={{ textDecoration: "none" }}>
          <Typography sx={{ color: "text.primary", fontWeight: 600, fontSize: "16px" }}>
            Register
          </Typography>
        </NavLink>
      </Box>

      {/* Hero section */}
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
