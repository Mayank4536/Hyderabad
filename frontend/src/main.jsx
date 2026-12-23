import React, { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App.jsx";
import AppContextProvider from "./context/AppContext.jsx";

import "./index.css";

// ==========================================
// OLD HASH ROUTER SUPPORT
// ==========================================

const migrateOldURL = () => {
  const { pathname, hash, origin } = window.location;

  if (pathname === "/" && hash.startsWith("#/")) {
    const oldPath = hash.substring(1);

    if (
      oldPath.startsWith("//") ||
      oldPath.includes("\\")
    ) {
      return;
    }

    const newURL = new URL(oldPath, origin);

    if (newURL.origin === origin) {
      window.history.replaceState(
        window.history.state,
        "",
        newURL.pathname +
          newURL.search +
          newURL.hash
      );
    }
  }
};

migrateOldURL();

// ==========================================
// REACT ROOT
// ==========================================

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Root element not found.");
}

// ==========================================
// DIRECT WEBSITE RENDERING
// ==========================================

ReactDOM.createRoot(rootElement).render(
  <StrictMode>
    <BrowserRouter>
      <AppContextProvider>
        <div className="min-h-screen bg-black">
          <App />
        </div>
      </AppContextProvider>
    </BrowserRouter>
  </StrictMode>
);