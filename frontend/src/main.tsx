import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

import theme from "./theme";
import LandingPage from "./pages/LandingPage";
import SignInPage from "./pages/SignInPage";
import RegisterPage from "./pages/RegisterPage";
import ProfileSettingsPage from "./pages/ProfileSettingsPage";
import ProjectSettingsPage from "./pages/project/ProjectSettingsPage";
import ProjectEventsPage from "./pages/project/ProjectEventsPage";
import DocumentationPage from "./pages/DocumentationPage";
import NotFoundPage from "./pages/NotFoundPage";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import React from "react";
import ProjectsPage from "./pages/ProjectsPage";
import ProjectWishlistPage from "./pages/project/ProjectWishlistPage";
import ProjectLayout from "./pages/project/ProjectLayout";
import DashboardUndefinedPage from "./pages/project/DashboardUndefinedPage";
import {DashboardPage} from "./pages/project/DashboardPage";
import AppLayout from "./pages/AppLayout";
import {AuthProvider} from "./context/AuthContext";

const root = document.getElementById("root")!;
const queryClient = new QueryClient();

ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={theme} defaultMode="system">
        <CssBaseline />
        <AuthProvider>
          <BrowserRouter>
            <Routes>
              <Route element={<AppLayout />}>
                <Route path="/" element={<LandingPage />} />
                <Route path="/signin" element={<SignInPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/profile" element={<ProfileSettingsPage />} />
                <Route path="/documentation" element={<DocumentationPage />} />

                <Route path="/projects" element={<ProjectsPage />} />

                <Route path="/projects/:projectid" element={<ProjectLayout />}>
                  <Route index element={<DashboardUndefinedPage />} />
                  <Route path="events" element={<ProjectEventsPage />} />
                  <Route path="settings" element={<ProjectSettingsPage />} />
                  <Route path="wishlist" element={<ProjectWishlistPage />} />
                  <Route path=":dashboardUrlId" element={<DashboardPage />} />
                </Route>

                <Route path="*" element={<NotFoundPage />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </AuthProvider>
      </ThemeProvider>
      <ReactQueryDevtools />

    </QueryClientProvider>
  </React.StrictMode>
);
