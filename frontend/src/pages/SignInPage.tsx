import { Box, Button, Stack, Typography } from "@mui/material"
import SATextField from "../components/TextField";
import { useNavigate } from "react-router";

import FloatingCard from "../components/FloatingCard";
import AbsoluteCenter from "../components/AbsoluteCenter";
import { useState } from "react";
import { backendURL } from "../utils/defaults";
import LoadingComponent from "../components/LoadingComponent";
import {useAuth} from "../context/AuthContext";
import {authenticatedFetch} from "../utils/authentication";

const SigninPage: React.FC = () => {
  let navigate = useNavigate();
  const { setName } = useAuth();

  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const basicAuth = "Basic " + btoa(`${email}:${password}`);

    setLoading(true);
    fetch(backendURL + "/signin", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": basicAuth
      },
      credentials: "include"
    })
        .then(r => {
          setLoading(false);
          if (!r.ok) throw new Error("signin failed");
          return r.json();
        })
        .then(() => {
          return authenticatedFetch(backendURL + "/userdata");
        })
        .then(r => {
          if (!r.ok) throw new Error("userdata failed");
          return r.json();
        })
        .then(data => {
          setName(data.name);
          navigate("/projects");
        })
        .catch(() => {
          setLoading(false);
          setError(true);
        });
  }

  const isButtonDisabled = !password || !email;

  return (
    <form onSubmit={(e) => {
      handleSubmit(e);
    }}>
      <AbsoluteCenter>
        <FloatingCard>

          <Stack direction="row" alignItems="center">
            <Box flexGrow={1} />
            <Stack direction="column" alignItems="center">
              <Typography align="center"
                variant="h4"
                component="h1"
                fontWeight={600}
                sx={{ margin: 1 }}>
                Sign In
              </Typography>

              <Typography align="center" color="text.secondary" variant="body2" component="p" sx={{ mt: 1 }}>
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
                    fontWeight: 600,
                    fontSize: "0.9rem",
                    color: "primary.main",
                    '&:hover': {
                      backgroundColor: "transparent",
                      textDecoration: "underline",
                    },
                  }}
                >
                  Register here...
                </Button>
              </Box>
            </Stack>
            <Box flexGrow={1} />
          </Stack>

          <SATextField
            error={error}
            id="email"
            label="Email"
            variant="outlined"
            value={email}
            autoComplete="email"
            type="email"
            onChange={(e) => {
              setEmail(e.target.value)
              setError(false);
            }}
          />
          <SATextField
            error={error}
            id="password"
            label="Password"
            variant="outlined"
            autoComplete="current-password"
            type="password"
            helperText={error ? "Email or password is incorrect." : ""}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value)
              setError(false);
            }}
          />

          <Stack direction="row" alignItems="center" paddingTop="15px" height="45px">
            <Box flexGrow={1} />

            <LoadingComponent open={loading}>
              <Button
                variant="contained"
                disableElevation
                disabled={isButtonDisabled}
                type="submit"
                sx={{
                  height: 45,
                  borderRadius: 2.4,
                  px: 10,
                }}
              >
                Sign In
              </Button>
            </LoadingComponent>
          

            <Box flexGrow={1} />
          </Stack>
        </FloatingCard>
      </AbsoluteCenter >
    </form>
  );
}

export default SigninPage;