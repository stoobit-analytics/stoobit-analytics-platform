import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

import theme from "./theme";
import LandingPage from "./pages/LandingPage";
import SignInPage from "./pages/SignInPage";
import RegisterPage from "./pages/RegisterPage";
import ProjectPage from "./pages/ProjectPage";
import ProjectSettings from "./pages/ProjectSettings";

const root = document.getElementById("root")!;

ReactDOM.createRoot(root).render(
  <ThemeProvider theme={theme}>
    <CssBaseline />
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/signin" element={<SignInPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route path="/projects" element={<LandingPage />} />
        <Route path="/projects/:projectid" element={<ProjectPage />} />
        <Route path="/projects/:projectid/:dashboardid" element={<ProjectPage />} />

        <Route path="/settings/:projectid" element={<ProjectSettings />} />
      </Routes>
    </BrowserRouter>
  </ThemeProvider>
);
