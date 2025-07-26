import { Stack, Typography } from "@mui/material";
import NavigationBar from "../components/NavigationBar";

import { useEffect } from "react";
import { authenticatedFetch } from "../utils/authentication";
import { useNavigate } from "react-router";
import { backendURL } from "../utils/defaults";
import BlurText from "../components/BlurText";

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
    <div>
      <NavigationBar />

      <Stack direction="column" alignItems="center" paddingTop={6}>
        <BlurText
          text="stoobit analytics"
          delay={20}
          animateBy="words"
          direction="top"
          style={{
            fontSize: '65px',
            fontWeight: 800,
            fontFamily: `'Plus Jakarta Sans', sans-serif`,
            lineHeight: 1.2,
            marginBottom: 5
          }}
        />
        <Typography
          variant="subtitle1"
          color="grey"
          fontSize={18}
        >
          See what matters. Ship what works.
        </Typography>
      </Stack>
    </div>
  );
};

export default LandingPage;