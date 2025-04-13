import { Box, Button, OutlinedInput, Stack, Typography } from "@mui/material"
import SATextField from "../components/TextField";
import { useNavigate } from "react-router";

import FloatingCard from "../components/FloatingCard";
import AbsoluteCenter from "../components/AbsoluteCenter";
import { useState } from "react";

const SigninPage: React.FC = () => {
  let navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = () => {
    // TODO: API CALL
  }

  const isButtonDisabled = !password || !email;

  return (
    <AbsoluteCenter>
      <FloatingCard>

        <Stack direction="row" alignItems="center">
          <Box flexGrow={1} />
          <Stack direction="column" alignItems="center">
            <Typography 
              align="center" 
              variant="h4" 
              component="h1" 
              fontWeight={600} 
              sx={{ margin: 1 }}
            >
              Sign In
            </Typography>

            <Typography align="center" color="text.secondary" variant="body2" component="p" sx={{ mt: 2 }}>
              Don't have an account yet?
            </Typography>
            <Box display="flex" justifyContent="center" alignItems="center" mt={1}>
              <Button
              variant="text"
              disableRipple
              onClick={() => navigate("/register")}
              sx={{
                textTransform: "none",
                p: 0,
                minWidth: 0,
                fontWeight: 600,
                fontSize: "0.9rem",
                color: "primary.main",
                '&:hover': {
                backgroundColor: "transparent",
                textDecoration: "underline",
                },
              }}
              >
              Register here
              </Button>
            </Box>
          </Stack>
          <Box flexGrow={1} />
        </Stack>


        <SATextField
          id="email"
          label="Email"
          variant="outlined"
          value={email}
          autoComplete="email"
          type="email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <SATextField
          id="password"
          label="Password"
          variant="outlined"
          autoComplete="current-password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <div style={{ padding: "1px" }}></div>

        <Stack direction="row" alignItems="center">
          <Box flexGrow={1} />

          <Button
            variant="contained"
            disableElevation
            disabled={isButtonDisabled}
            onClick={handleSubmit}
            sx={{
              height: 45,
              borderRadius: 2.4,
              px: 10,
            }}
          >
            Sign In
          </Button>

          <Box flexGrow={1} />
        </Stack>
      </FloatingCard>
    </AbsoluteCenter >
  );
}

export default SigninPage;