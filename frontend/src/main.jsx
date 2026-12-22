import React, {
  StrictMode,
  useEffect,
  useState,
} from "react";

import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";

import App from "./App.jsx";
import AppContextProvider from "./context/AppContext.jsx";
import WelcomeLoader from "./component/WelcomeLoader";
import AgeVerification from "./component/AgeVerification";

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
// AGE VERIFICATION SETTINGS
// ==========================================

const AGE_STORAGE_KEY = "age_verified_date";

// Get Current Date

const getTodayDate = () => {
  return new Date().toDateString();
};

// ==========================================
// CHECK AGE VERIFICATION
// ==========================================

const isAgeVerified = () => {
  try {
    const verifiedDate =
      window.sessionStorage.getItem(
        AGE_STORAGE_KEY
      );

    return verifiedDate === getTodayDate();
  } catch {
    return false;
  }
};

// ==========================================
// SAVE AGE VERIFICATION
// ==========================================

const saveAgeVerification = () => {
  try {
    window.sessionStorage.setItem(
      AGE_STORAGE_KEY,
      getTodayDate()
    );
  } catch {
    // Continue if storage is unavailable
  }
};

// ==========================================
// MAIN APPLICATION
// ==========================================

const MainApplication = () => {
  const reduceMotion = useReducedMotion();

  // Initial Website Stage

  const [stage, setStage] = useState(() => {
    if (!isAgeVerified()) {
      return "verify";
    }

    return reduceMotion ? "website" : "welcome";
  });

  // ========================================
  // AGE VERIFICATION SUCCESS
  // ========================================

  const handleVerification = () => {
    saveAgeVerification();

    if (reduceMotion) {
      setStage("website");
    } else {
      setStage("welcome");
    }
  };

  // ========================================
  // PREMIUM WELCOME ANIMATION
  // ========================================

  useEffect(() => {
    if (stage !== "welcome") return;

    const timer = window.setTimeout(() => {
      setStage("website");
    }, 3000);

    return () => {
      window.clearTimeout(timer);
    };
  }, [stage]);

  // ========================================
  // WEBSITE SCROLL MANAGEMENT
  // ========================================

  const shouldLockScroll = stage !== "website";

  useEffect(() => {
    if (!shouldLockScroll) return;

    const html = document.documentElement;
    const body = document.body;

    const previousHtmlOverflow =
      html.style.overflow;

    const previousBodyOverflow =
      body.style.overflow;

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";

    return () => {
      html.style.overflow =
        previousHtmlOverflow;

      body.style.overflow =
        previousBodyOverflow;
    };
  }, [shouldLockScroll]);

  // ========================================
  // REDUCED MOTION SUPPORT
  // ========================================

  useEffect(() => {
    if (
      reduceMotion &&
      stage === "welcome"
    ) {
      setStage("website");
    }
  }, [reduceMotion, stage]);

  // ========================================
  // STEP 1 - AGE VERIFICATION
  // ========================================

  if (stage === "verify") {
    return (
      <AgeVerification
        onVerify={handleVerification}
      />
    );
  }

  // ========================================
  // STEP 2 - WELCOME ANIMATION
  // STEP 3 - MAIN WEBSITE
  // ========================================

  return (
    <AnimatePresence mode="wait">

      {stage === "welcome" && (
        <WelcomeLoader
          key="welcome-loader"
        />
      )}

      {stage === "website" && (
        <motion.div
          key="main-website"
          initial={
            reduceMotion
              ? false
              : {
                  opacity: 0,
                }
          }
          animate={{
            opacity: 1,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.6,
            ease: "easeOut",
          }}
          className="min-h-screen bg-black"
        >
          <App />
        </motion.div>
      )}

    </AnimatePresence>
  );
};

// ==========================================
// REACT ROOT
// ==========================================

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Root element not found.");
}

// ==========================================
// RENDER APPLICATION
// ==========================================

ReactDOM.createRoot(rootElement).render(
  <StrictMode>
    <BrowserRouter>
      <AppContextProvider>
        <MainApplication />
      </AppContextProvider>
    </BrowserRouter>
  </StrictMode>
);