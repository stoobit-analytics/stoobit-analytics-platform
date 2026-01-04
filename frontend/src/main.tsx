import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

import theme from "./theme";
import LandingPage from "./pages/LandingPage";
import SignInPage from "./pages/SignInPage";
import RegisterPage from "./pages/RegisterPage";
import ProfileSettingsPage from "./pages/ProfileSettingsPage";
import ProjectPage from "./pages/ProjectPage";
import ProjectSettingsPage from "./pages/ProjectSettingsPage";
import ProjectEventsPage from "./pages/ProjectEventsPage";
import ProjectsPage from "./pages/ProjectsPage";
import DocumentationPage from "./pages/DocumentationPage";
import NotFoundPage from "./pages/NotFoundPage";
import ProjectWishlistPage from "./pages/ProjectWishlistPage";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import React from "react";

const root = document.getElementById("root")!;
const queryClient = new QueryClient();

ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/signin" element={<SignInPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/profile" element={<ProfileSettingsPage />} />
            <Route path="/documentation" element={<DocumentationPage />} />

            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:projectid" element={<ProjectPage />} />
            <Route path="/projects/:projectid/events" element={<ProjectEventsPage />} />
            <Route path="/projects/:projectid/settings" element={<ProjectSettingsPage />} />
            <Route path="/projects/:projectid/wishlist" element={<ProjectWishlistPage />} />
            <Route path="/projects/:projectid/:dashboardid" element={<ProjectPage />} />

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
      <ReactQueryDevtools />
    </QueryClientProvider>
  </React.StrictMode>
);
