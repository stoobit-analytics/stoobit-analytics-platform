import { Box, Button, CircularProgress, OutlinedInput, Stack, Typography } from "@mui/material"
import SATextField from "../components/TextField";
import { useNavigate } from "react-router";

import FloatingCard from "../components/FloatingCard";
import AbsoluteCenter from "../components/AbsoluteCenter";
import { useEffect, useState } from "react";

import { backendURL } from "../utils/defaults";
import checkIfSignedIn, { authenticatedFetch } from "../utils/authentication";

const RegisterPage: React.FC = () => {
    let navigate = useNavigate();

    const [error, setError] = useState(false);
    const [loading, setLoading] = useState(false);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [registered, setRegistered] = useState(false);

    useEffect(() => {
        const basicAuth = "Basic " + btoa(`${email}:${password}`);
        const fetchLogin = async () => {
            fetch(backendURL + "/signin", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": basicAuth
                },
                credentials: 'include'
            })
                .then(response => {
                    if (!response.ok) {
                        throw new Error(`HTTP Error. Status: ${response.status}`);
                    }
                    return response.json();
                })
                .then(data => {
                    setLoading(false);
                    navigate("/projects");
                })
                .catch(_ => {
                });
        };

        fetchLogin();

        var intervalId = -1;
        if (registered) {
            intervalId = setInterval(fetchLogin, 3000);
        }
        if (intervalId != -1) {
            return () => clearInterval(intervalId);
        }
    }, [registered]);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const basicAuth = "Basic " + btoa(`${email}:${password}`);
        const payload = {
            name: name,
        };

        setLoading(true);
        fetch(backendURL + "/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": basicAuth
            },
            body: JSON.stringify(payload)
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP Error. Status: ${response.status}`);
                }
                return response.json();
            })
            .then(data => {
                setRegistered(true);
            })
            .catch(_ => {
                setError(true);
                setLoading(false);
            });
    }

    useEffect(() => {
        if (checkIfSignedIn()) {
            navigate("/projects");
        }
    }, []);

    const isButtonDisabled = !name || !password || !email;

    return (
        <form onSubmit={(e) => {
            handleSubmit(e);
        }}>
            <AbsoluteCenter>
                <FloatingCard>
                    <Typography align="center" color="text.secondary" variant="body1" component="p" sx={{ mt: 1 }}>
                        Registrations are currently not available.
                    </Typography>

                    <Box display="flex" justifyContent="center" alignItems="center" mt={1}>
                        <Button
                            variant="text"
                            disableRipple
                            onClick={() => navigate("/signin")}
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
                            Sign in...
                        </Button>
                    </Box>

                    {/*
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
                                Create Account
                            </Typography>

                            <Typography align="center" color="text.secondary" variant="body2" component="p" sx={{ mt: 1 }}>
                                Already have an account?
                            </Typography>
                            <Box display="flex" justifyContent="center" alignItems="center" mt={1}>
                                <Button
                                    variant="text"
                                    disableRipple
                                    onClick={() => navigate("/signin")}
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
                                    Sign in...
                                </Button>
                            </Box>
                        </Stack>
                        <Box flexGrow={1} />
                    </Stack>

                    <SATextField
                        id="name"
                        label="Name"
                        variant="outlined"
                        value={name}
                        autoComplete="name"
                        onChange={(e) => setName(e.target.value)}
                    />
                    <SATextField
                        error={error}
                        id="email"
                        label="Email"
                        variant="outlined"
                        value={email}
                        autoComplete="email"
                        type="email"
                        helperText={error ? "An account with this email already exists." : ""}
                        onChange={(e) => {
                            setEmail(e.target.value)
                            setError(false)
                        }}
                    />
                    <SATextField
                        id="password"
                        label="Password"
                        variant="outlined"
                        autoComplete="new-password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <Stack direction="row" alignItems="center" paddingTop="15px" height="45px">
                        <Box flexGrow={1} />

                        {loading ? (
                            <CircularProgress sx={{ height: 45 }} />
                        ) : (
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
                                Register
                            </Button>
                        )}

                        <Box flexGrow={1} />
                    </Stack>
                    */}
                </FloatingCard>
            </AbsoluteCenter >
        </form>
    );
}

export default RegisterPage;