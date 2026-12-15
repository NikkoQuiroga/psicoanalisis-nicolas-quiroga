import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "@dr.pogodin/react-helmet";
import { startMeasurement } from "./analytics/events.js";
import App from "./App.jsx";
import "./index.css";
import "./pages/Home.css";

const app = (
  <React.StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </React.StrictMode>
);

const root = document.getElementById("root");
const path = window.location.pathname.replace(/\/+$/, "") + "/";
if (root.dataset.path === path) {
  hydrateRoot(root, app);
} else {
  // Dev server and the SPA fallback have no matching prerendered route.
  createRoot(root).render(app);
}

try {
  startMeasurement();
} catch {
  // Contact must also work when a browser blocks analytics.
}
