import React, {
  StrictMode,
  useLayoutEffect,
} from "react";

import ReactDOM from "react-dom/client";

import {
  BrowserRouter,
  useLocation,
} from "react-router-dom";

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
// BROWSER SCROLL RESTORATION
// ==========================================

if ("scrollRestoration" in window.history) {
  window.history.scrollRestoration = "manual";
}

// ==========================================
// AUTOMATIC PAGE SCROLL TO TOP
// ==========================================

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    // Preserve internal anchor links

    if (hash) {
      return;
    }

    // Reset scroll position on page change

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [pathname, hash]);

  return null;
};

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

      {/* Automatic Scroll Management */}

      <ScrollToTop />

      <AppContextProvider>
        <div className="min-h-screen bg-black">
          <App />
        </div>
      </AppContextProvider>

    </BrowserRouter>
  </StrictMode>
);