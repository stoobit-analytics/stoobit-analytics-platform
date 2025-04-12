import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";

import LandingPage from "./pages/LandingPage";
import SignInPage from "./pages/SignInPage";
import RegisterPage from "./pages/RegisterPage";
import ProfileSettingsPage from "./pages/ProfileSettingsPage";

const root = document.getElementById("root")!;

ReactDOM.createRoot(root).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={< LandingPage/>} />
      <Route path="/signin" element={< SignInPage/>} />
      <Route path="/register" element={< RegisterPage/>} />
      <Route path="/profile" element={< ProfileSettingsPage />} />
    </Routes>
  </BrowserRouter>
);