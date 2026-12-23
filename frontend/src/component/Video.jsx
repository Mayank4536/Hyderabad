import React, { useEffect, useRef, useState } from "react";

import {
  FaPlay,
  FaPause,
  FaVolumeUp,
  FaVolumeMute,
  FaExpand,
  FaCrown,
  FaYoutube,
  FaRedoAlt,
} from "react-icons/fa";

// ==========================================
// ORIGINAL VIDEO CONFIGURATION
// ==========================================

const VIDEO_ID = "gGnGSKKsATM";

const VIDEO_URL = `https://www.youtube.com/watch?v=${VIDEO_ID}`;

// ==========================================
// YOUTUBE IFRAME API LOADER
// ==========================================

let youtubeApiPromise = null;

const loadYouTubeAPI = () => {
  if (window.YT?.Player) {
    return Promise.resolve(window.YT);
  }

  if (youtubeApiPromise) {
    return youtubeApiPromise;
  }

  youtubeApiPromise = new Promise((resolve, reject) => {
    const scriptURL = "https://www.youtube.com/iframe_api";

    const existingScript = document.querySelector(`script[src="${scriptURL}"]`);

    const script = existingScript || document.createElement("script");

    const previousCallback = window.onYouTubeIframeAPIReady;

    let completed = false;

    const cleanup = () => {
      window.clearTimeout(timeout);

      window.clearInterval(checkTimer);

      script.removeEventListener("error", handleError);

      if (window.onYouTubeIframeAPIReady === handleReady) {
        window.onYouTubeIframeAPIReady = previousCallback;
      }
    };

    const finishLoading = () => {
      if (completed || !window.YT?.Player) {
        return;
      }

      completed = true;

      cleanup();

      resolve(window.YT);
    };

    const handleReady = () => {
      finishLoading();

      if (typeof previousCallback === "function") {
        previousCallback();
      }
    };

    const handleError = () => {
      if (completed) {
        return;
      }

      completed = true;

      cleanup();

      if (script.dataset.videoSection === "true") {
        script.remove();
      }

      reject(new Error("YouTube API failed to load"));
    };

    const timeout = window.setTimeout(handleError, 20000);

    const checkTimer = window.setInterval(finishLoading, 250);

    window.onYouTubeIframeAPIReady = handleReady;

    script.addEventListener("error", handleError);

    if (!existingScript) {
      script.src = scriptURL;

      script.async = true;

      script.dataset.videoSection = "true";

      document.head.appendChild(script);
    }
  }).catch((error) => {
    youtubeApiPromise = null;

    throw error;
  });

  return youtubeApiPromise;
};

// ==========================================
// MAIN VIDEO COMPONENT
// ==========================================

const VideoSection = () => {
  const videoRef = useRef(null);

  const playerRef = useRef(null);

  const [isMuted, setIsMuted] = useState(true);

  const [isPlaying, setIsPlaying] = useState(false);

  const [isReady, setIsReady] = useState(false);

  const [hasError, setHasError] = useState(false);

  const [retryCount, setRetryCount] = useState(0);

  const [fullscreenError, setFullscreenError] = useState(false);

  // ========================================
  // INITIALIZE YOUTUBE PLAYER
  // ========================================

  useEffect(() => {
    let cancelled = false;

    let player = null;

    let syncTimer = null;

    let playerTimeout = null;

    const container = videoRef.current;

    const handlePlayerError = () => {
      if (cancelled) {
        return;
      }

      window.clearInterval(syncTimer);

      window.clearTimeout(playerTimeout);

      setHasError(true);

      setIsReady(false);

      setIsPlaying(false);

      playerRef.current = null;
    };

    const initializePlayer = async () => {
      try {
        const YT = await loadYouTubeAPI();

        if (cancelled || !container) {
          return;
        }

        const playerElement = document.createElement("div");

        container.replaceChildren(playerElement);

        playerTimeout = window.setTimeout(handlePlayerError, 20000);

        player = new YT.Player(playerElement, {
          width: "100%",

          height: "100%",

          videoId: VIDEO_ID,

          playerVars: {
            autoplay: 0,
            controls: 1,
            playsinline: 1,
            rel: 0,
            fs: 1,
            enablejsapi: 1,
            origin: window.location.origin,
          },

          events: {
            onReady: (event) => {
              if (cancelled) {
                return;
              }

              window.clearTimeout(playerTimeout);

              const currentPlayer = event.target;

              playerRef.current = currentPlayer;

              currentPlayer.mute();

              currentPlayer
                .getIframe()
                .setAttribute("title", "Watch Our Latest Collection");

              setIsMuted(true);

              setIsReady(true);

              setHasError(false);

              window.clearInterval(syncTimer);

              syncTimer = window.setInterval(() => {
                const activePlayer = playerRef.current;

                if (
                  !cancelled &&
                  activePlayer?.isMuted &&
                  activePlayer?.getVolume
                ) {
                  setIsMuted(
                    activePlayer.isMuted() || activePlayer.getVolume() === 0,
                  );
                }
              }, 600);
            },

            onStateChange: (event) => {
              if (cancelled) {
                return;
              }

              setIsPlaying(
                event.data === YT.PlayerState.PLAYING ||
                  event.data === YT.PlayerState.BUFFERING,
              );
            },

            onError: handlePlayerError,
          },
        });
      } catch {
        handlePlayerError();
      }
    };

    initializePlayer();

    return () => {
      cancelled = true;

      window.clearInterval(syncTimer);

      window.clearTimeout(playerTimeout);

      playerRef.current = null;

      if (player?.destroy) {
        player.destroy();
      }

      container?.replaceChildren();
    };
  }, [retryCount]);

  // ========================================
  // PLAY AND PAUSE
  // ========================================

  const togglePlay = () => {
    const player = playerRef.current;

    if (!player || !isReady) {
      return;
    }

    if (isPlaying) {
      player.pauseVideo();
    } else {
      player.playVideo();
    }
  };

  // ========================================
  // MUTE AND UNMUTE
  // ========================================

  const toggleMute = () => {
    const player = playerRef.current;

    if (!player || !isReady) {
      return;
    }

    if (player.isMuted() || player.getVolume() === 0) {
      player.unMute();

      if (player.getVolume() === 0) {
        player.setVolume(70);
      }

      setIsMuted(false);
    } else {
      player.mute();

      setIsMuted(true);
    }
  };

  // ========================================
  // FULLSCREEN VIDEO
  // ========================================

  const handleFullscreen = async () => {
    const player = playerRef.current;

    if (!player || !isReady) {
      return;
    }

    const iframe = player.getIframe();

    setFullscreenError(false);

    try {
      if (iframe.requestFullscreen) {
        await iframe.requestFullscreen();
      } else if (iframe.webkitRequestFullscreen) {
        await iframe.webkitRequestFullscreen();
      } else {
        setFullscreenError(true);
      }
    } catch {
      setFullscreenError(true);
    }
  };

  // ========================================
  // RETRY VIDEO LOADING
  // ========================================

  const retryVideo = () => {
    setHasError(false);

    setIsReady(false);

    setIsPlaying(false);

    setIsMuted(true);

    setFullscreenError(false);

    setRetryCount((previous) => previous + 1);
  };

  return (
    <>
      <style>{`

        /* ======================================
           MAIN PREMIUM VIDEO SECTION
        ====================================== */

        .premium-video-section {
          position: relative;

          display: block;

          width: 100%;
          max-width: 100%;

          margin: 0;
          padding: 70px 20px;

          isolation: isolate;

          overflow: hidden;

          color: #ffffff;

          background:
            radial-gradient(
              ellipse at 50% 0%,
              rgba(212,175,55,0.085),
              transparent 58%
            ),
            radial-gradient(
              ellipse at 50% 100%,
              rgba(212,175,55,0.04),
              transparent 60%
            ),
            linear-gradient(
              180deg,
              #050505 0%,
              #101010 50%,
              #050505 100%
            );
        }

        .premium-video-section,
        .premium-video-section *,
        .premium-video-section *::before,
        .premium-video-section *::after {
          box-sizing: border-box;
        }

        /* ======================================
           SECTION TOP GOLDEN BORDER
        ====================================== */

        .premium-video-section::before {
          content: "";

          position: absolute;

          top: 0;
          left: 0;

          width: 100%;
          height: 1px;

          background: linear-gradient(
            90deg,
            transparent,
            rgba(212,175,55,0.2),
            rgba(245,215,121,0.65),
            rgba(212,175,55,0.2),
            transparent
          );

          pointer-events: none;
        }

        /* ======================================
           AMBIENT GOLDEN BACKGROUND
        ====================================== */

        .premium-video-glow {
          position: absolute;

          top: 50%;
          left: 50%;

          transform: translate(-50%, -50%);

          width: 100%;
          max-width: 1250px;

          height: 80%;

          background: radial-gradient(
            ellipse at center,
            rgba(212,175,55,0.065),
            transparent 72%
          );

          pointer-events: none;

          z-index: 0;
        }

        /* ======================================
           MAIN VIDEO CONTAINER
        ====================================== */

        .premium-video-container {
          position: relative;

          width: 100%;
          max-width: 1160px;

          margin: 0 auto;
          padding: 0;

          z-index: 1;
        }

        /* ======================================
           PREMIUM VIDEO HEADER
        ====================================== */

        .premium-video-header {
          display: flex;

          flex-direction: column;

          align-items: center;
          justify-content: center;

          width: 100%;

          margin: 0 auto 42px;
          padding: 0;

          text-align: center;
        }

        /* ======================================
           PREMIUM CROWN BADGE
        ====================================== */

        .premium-video-badge {
          display: inline-flex;

          align-items: center;
          justify-content: center;

          gap: 10px;

          max-width: 100%;

          margin-bottom: 22px;

          padding: 11px 22px;

          border-radius: 50px;

          border: 1px solid
            rgba(212,175,55,0.3);

          background: linear-gradient(
            135deg,
            rgba(212,175,55,0.14),
            rgba(212,175,55,0.035)
          );

          color: #efd17a;

          font-size: 11px;

          font-weight: 600;

          line-height: 1.5;

          letter-spacing: 2.2px;

          text-transform: uppercase;

          box-shadow:
            0 5px 18px rgba(0,0,0,0.2),
            inset 0 1px 0
            rgba(255,255,255,0.05);
        }

        .premium-video-badge svg {
          display: block;

          width: 17px;
          height: 17px;

          flex-shrink: 0;

          color: #f5d779;
        }

        /* ======================================
           ORIGINAL VIDEO HEADING
        ====================================== */

        .premium-video-heading {
          display: block;

          width: 100%;

          margin: 0 auto;
          padding: 0;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: clamp(34px, 4vw, 54px);

          font-weight: 500;

          line-height: 1.3;

          letter-spacing: -0.8px;

          color: #f6f2e9;

          text-align: center;

          text-wrap: balance;

          overflow-wrap: break-word;
        }

        /* Golden Heading Text */

        .premium-video-gold {
          color: #efd17a;

          background: linear-gradient(
            120deg,
            #fff1b8 0%,
            #f5d779 28%,
            #d4af37 55%,
            #f8df91 85%,
            #fff0ad 100%
          );

          -webkit-background-clip: text;
          background-clip: text;

          -webkit-text-fill-color: transparent;
        }

        /* ======================================
           PREMIUM GOLDEN DIVIDER
        ====================================== */

        .premium-video-divider {
          display: flex;

          align-items: center;
          justify-content: center;

          width: 100%;

          gap: 14px;

          margin: 26px auto 0;

          pointer-events: none;
        }

        .premium-video-divider::before,
        .premium-video-divider::after {
          content: "";

          width: 105px;
          max-width: 35%;

          height: 1px;
        }

        .premium-video-divider::before {
          background: linear-gradient(
            90deg,
            transparent,
            #d4af37
          );
        }

        .premium-video-divider::after {
          background: linear-gradient(
            90deg,
            #d4af37,
            transparent
          );
        }

        .premium-video-diamond {
          width: 9px;
          height: 9px;

          flex-shrink: 0;

          transform: rotate(45deg);

          background: linear-gradient(
            135deg,
            #fff0b3,
            #d4af37
          );

          box-shadow:
            0 0 14px
            rgba(212,175,55,0.45);
        }

        /* ======================================
           CINEMATIC VIDEO FRAME
        ====================================== */

        .premium-video-frame {
          position: relative;

          width: 100%;
          max-width: 100%;

          margin: 0 auto;

          padding: 12px;

          border: 1px solid
            rgba(212,175,55,0.35);

          border-radius: 25px;

          background:
            radial-gradient(
              ellipse at 50% 0%,
              rgba(212,175,55,0.1),
              transparent 60%
            ),
            linear-gradient(
              145deg,
              #1b1914,
              #111111,
              #090909
            );

          box-shadow:
            0 25px 65px rgba(0,0,0,0.55),
            0 0 30px rgba(212,175,55,0.075),
            inset 0 1px 0
            rgba(255,255,255,0.05);

          overflow: hidden;
        }

        /* Golden Frame Top Line */

        .premium-video-frame::before {
          content: "";

          position: absolute;

          top: 0;
          left: 0;

          width: 100%;
          height: 2px;

          background: linear-gradient(
            90deg,
            transparent,
            #d4af37,
            #fff0b3,
            #d4af37,
            transparent
          );

          pointer-events: none;

          z-index: 2;
        }

        /* ======================================
           RESPONSIVE VIDEO PLAYER
        ====================================== */

        .premium-video-player {
          position: relative;

          display: block;

          width: 100%;
          max-width: 100%;

          aspect-ratio: 16 / 9;

          min-height: 200px;

          overflow: hidden;

          border-radius: 17px;

          border: 1px solid
            rgba(255,255,255,0.08);

          background: #000000;

          isolation: isolate;
        }

        .premium-video-embed {
          position: absolute;

          inset: 0;

          width: 100%;
          height: 100%;

          margin: 0;
          padding: 0;

          z-index: 1;
        }

        .premium-video-embed iframe {
          position: absolute;

          inset: 0;

          display: block;

          width: 100% !important;
          height: 100% !important;

          margin: 0;
          padding: 0;

          border: none;

          pointer-events: auto;
        }

        /* ======================================
           VIDEO LOADING SCREEN
        ====================================== */

        .premium-video-loading {
          position: absolute;

          inset: 0;

          display: flex;

          align-items: center;
          justify-content: center;

          background:
            radial-gradient(
              ellipse at center,
              #211c11,
              #080808 70%
            );

          pointer-events: none;

          z-index: 2;
        }

        .premium-video-spinner {
          width: 48px;
          height: 48px;

          border: 3px solid
            rgba(212,175,55,0.18);

          border-top-color: #f5d779;

          border-right-color: #d4af37;

          border-radius: 50%;

          animation:
            premiumVideoSpin 0.9s linear infinite;
        }

        @keyframes premiumVideoSpin {
          from {
            transform: rotate(0deg);
          }

          to {
            transform: rotate(360deg);
          }
        }

        /* ======================================
           VIDEO ERROR SCREEN
        ====================================== */

        .premium-video-error {
          position: absolute;

          inset: 0;

          display: flex;

          flex-direction: column;

          align-items: center;
          justify-content: center;

          gap: 15px;

          padding: 18px;

          text-align: center;

          background: linear-gradient(
            145deg,
            #171717,
            #090909
          );

          z-index: 3;
        }

        .premium-video-error > svg {
          width: 42px;
          height: 42px;

          color: #dfb953;
        }

        .premium-video-error p {
          margin: 0;

          color: #e5e5e5;

          font-size: 16px;

          line-height: 1.6;
        }

        .premium-video-error-actions {
          display: flex;

          align-items: center;
          justify-content: center;

          flex-wrap: wrap;

          gap: 10px;
        }

        .premium-video-retry,
        .premium-video-error-link {
          display: inline-flex;

          align-items: center;
          justify-content: center;

          gap: 8px;

          min-height: 42px;

          padding: 10px 17px;

          border-radius: 10px;

          border: 1px solid
            rgba(212,175,55,0.35);

          background: rgba(212,175,55,0.1);

          color: #efd17a;

          font-size: 13px;
          font-weight: 600;

          text-decoration: none;

          cursor: pointer;
        }

        /* ======================================
           PREMIUM VIDEO CONTROLS
        ====================================== */

        .premium-video-controls {
          position: relative;

          display: flex;

          align-items: center;
          justify-content: space-between;

          gap: 16px;

          width: 100%;

          margin: 0;

          padding: 17px 8px 6px;
        }

        .premium-video-controls-left,
        .premium-video-controls-right {
          display: flex;

          align-items: center;

          gap: 12px;

          min-width: 0;
        }

        /* ======================================
           COMMON CONTROL BUTTON
        ====================================== */

        .premium-video-button,
        .premium-video-youtube {
          position: relative;

          display: inline-flex;

          align-items: center;
          justify-content: center;

          gap: 10px;

          min-height: 46px;

          margin: 0;

          padding: 12px 20px;

          border-radius: 12px;

          border: 1px solid
            rgba(212,175,55,0.23);

          background: linear-gradient(
            135deg,
            rgba(255,255,255,0.055),
            rgba(255,255,255,0.015)
          );

          color: #e8e8e8;

          font-family: inherit;

          font-size: 14px;

          font-weight: 500;

          line-height: 1.4;

          text-decoration: none;

          white-space: nowrap;

          cursor: pointer;

          user-select: none;

          -webkit-tap-highlight-color:
            transparent;

          touch-action: manipulation;

          transition:
            transform 0.25s ease,
            border-color 0.25s ease,
            background 0.25s ease,
            box-shadow 0.25s ease;
        }

        .premium-video-button svg,
        .premium-video-youtube svg {
          display: block;

          flex-shrink: 0;

          pointer-events: none;
        }

        /* ======================================
           GOLDEN PLAY BUTTON
        ====================================== */

        .premium-video-play {
          min-width: 112px;

          color: #1b1405;

          font-weight: 600;

          border-color:
            rgba(255,230,160,0.65);

          background: linear-gradient(
            125deg,
            #fff0b3 0%,
            #f2d37b 30%,
            #e3be55 65%,
            #c99c32 100%
          );

          box-shadow:
            0 5px 15px
            rgba(212,175,55,0.14),
            inset 0 1px 2px
            rgba(255,255,255,0.35);
        }

        /* ======================================
           VOLUME BUTTON
        ====================================== */

        .premium-video-volume {
          min-width: 120px;

          color: #efd17a;

          background: linear-gradient(
            135deg,
            rgba(212,175,55,0.12),
            rgba(212,175,55,0.035)
          );
        }

        /* ======================================
           YOUTUBE BUTTON
        ====================================== */

        .premium-video-youtube {
          color: #ffffff;

          border-color:
            rgba(255,80,80,0.25);

          background: linear-gradient(
            135deg,
            rgba(255,0,0,0.13),
            rgba(255,0,0,0.035)
          );
        }

        .premium-video-youtube svg {
          width: 22px;
          height: 22px;

          color: #ff4848;
        }

        /* ======================================
           FULLSCREEN BUTTON
        ====================================== */

        .premium-video-fullscreen {
          width: 46px;
          height: 46px;

          flex-shrink: 0;

          padding: 0;

          color: #efd17a;
        }

        /* ======================================
           DISABLED BUTTONS
        ====================================== */

        .premium-video-button:disabled {
          opacity: 0.5;

          cursor: not-allowed;

          box-shadow: none;
        }

        /* ======================================
           KEYBOARD ACCESSIBILITY
        ====================================== */

        .premium-video-button:focus-visible,
        .premium-video-youtube:focus-visible,
        .premium-video-retry:focus-visible,
        .premium-video-error-link:focus-visible {
          outline: 2px solid #f5d779;

          outline-offset: 4px;
        }

        /* ======================================
           FULLSCREEN MESSAGE
        ====================================== */

        .premium-video-message {
          margin: 10px 0 4px;

          padding: 0 10px;

          color: #efd17a;

          font-size: 13px;

          text-align: center;

          line-height: 1.6;
        }

        /* ======================================
           DESKTOP HOVER EFFECTS
        ====================================== */

        @media (hover: hover) and (pointer: fine) {

          .premium-video-button:not(:disabled):hover,
          .premium-video-youtube:hover,
          .premium-video-retry:hover,
          .premium-video-error-link:hover {
            transform: translateY(-3px);

            border-color:
              rgba(245,215,121,0.55);
          }

          .premium-video-play:not(:disabled):hover {
            box-shadow:
              0 9px 24px
              rgba(212,175,55,0.25);
          }

          .premium-video-volume:not(:disabled):hover,
          .premium-video-fullscreen:not(:disabled):hover {
            background:
              rgba(212,175,55,0.16);
          }

          .premium-video-youtube:hover {
            background:
              rgba(255,0,0,0.16);

            border-color:
              rgba(255,80,80,0.5);
          }
        }

        /* ======================================
           BUTTON PRESS EFFECT
        ====================================== */

        .premium-video-button:not(:disabled):active,
        .premium-video-youtube:active {
          transform: scale(0.96);
        }

        /* ======================================
           BOTTOM GOLDEN BORDER
        ====================================== */

        .premium-video-bottom {
          width: 100%;
          height: 1px;

          margin: 45px auto 0;

          background: linear-gradient(
            90deg,
            transparent,
            rgba(212,175,55,0.15),
            rgba(245,215,121,0.65),
            rgba(212,175,55,0.15),
            transparent
          );

          pointer-events: none;
        }

        /* ======================================
           TABLET RESPONSIVE
        ====================================== */

        @media (max-width: 768px) {

          .premium-video-section {
            padding: 48px 15px;
          }

          .premium-video-header {
            margin-bottom: 30px;
          }

          .premium-video-heading {
            font-size: 37px;

            line-height: 1.35;
          }

          .premium-video-badge {
            padding: 9px 17px;

            margin-bottom: 18px;

            gap: 8px;

            font-size: 10px;

            letter-spacing: 1.6px;
          }

          .premium-video-badge svg {
            width: 16px;
            height: 16px;
          }

          .premium-video-divider {
            margin-top: 21px;

            gap: 11px;
          }

          .premium-video-divider::before,
          .premium-video-divider::after {
            width: 80px;
          }

          .premium-video-diamond {
            width: 8px;
            height: 8px;
          }

          .premium-video-frame {
            padding: 9px;

            border-radius: 20px;
          }

          .premium-video-player {
            border-radius: 14px;
          }

          .premium-video-controls {
            padding: 14px 5px 5px;

            gap: 10px;
          }

          .premium-video-controls-left,
          .premium-video-controls-right {
            gap: 8px;
          }

          .premium-video-button,
          .premium-video-youtube {
            min-height: 44px;

            padding: 11px 15px;

            gap: 8px;

            font-size: 13px;
          }

          .premium-video-play {
            min-width: 95px;
          }

          .premium-video-volume {
            min-width: 105px;
          }

          .premium-video-fullscreen {
            width: 44px;
            height: 44px;

            padding: 0;
          }
        }

        /* ======================================
           MOBILE RESPONSIVE
        ====================================== */

        @media (max-width: 540px) {

          .premium-video-section {
            padding: 38px 10px;
          }

          .premium-video-header {
            margin-bottom: 24px;
          }

          .premium-video-heading {
            font-size: 30px;

            line-height: 1.4;

            letter-spacing: -0.4px;
          }

          .premium-video-badge {
            padding: 8px 15px;

            margin-bottom: 16px;

            font-size: 10px;

            letter-spacing: 1.4px;
          }

          .premium-video-divider {
            margin-top: 18px;
          }

          .premium-video-divider::before,
          .premium-video-divider::after {
            width: 65px;
          }

          .premium-video-frame {
            padding: 6px;

            border-radius: 16px;
          }

          .premium-video-player {
            border-radius: 11px;
          }

          .premium-video-controls {
            display: grid;

            grid-template-columns:
              minmax(0, 1fr) auto;

            gap: 8px;

            padding: 11px 3px 5px;
          }

          .premium-video-controls-left,
          .premium-video-controls-right {
            gap: 7px;
          }

          .premium-video-button,
          .premium-video-youtube {
            min-height: 42px;

            padding: 10px 12px;

            gap: 7px;

            border-radius: 10px;

            font-size: 12px;
          }

          .premium-video-play {
            min-width: 78px;
          }

          .premium-video-volume {
            min-width: 90px;
          }

          .premium-video-youtube {
            width: 44px;
            height: 44px;

            padding: 0;
          }

          .premium-video-youtube span {
            display: none;
          }

          .premium-video-youtube svg {
            width: 22px;
            height: 22px;
          }

          .premium-video-fullscreen {
            width: 44px;
            height: 44px;

            padding: 0;
          }

          .premium-video-spinner {
            width: 38px;
            height: 38px;
          }

          .premium-video-bottom {
            margin-top: 30px;
          }
        }

        /* ======================================
           EXTRA SMALL MOBILE
        ====================================== */

        @media (max-width: 360px) {

          .premium-video-section {
            padding: 32px 8px;
          }

          .premium-video-heading {
            font-size: 26px;
          }

          .premium-video-badge {
            font-size: 9px;

            letter-spacing: 1.3px;
          }

          .premium-video-frame {
            padding: 5px;

            border-radius: 14px;
          }

          .premium-video-controls {
            gap: 6px;

            padding: 10px 2px 5px;
          }

          .premium-video-controls-left,
          .premium-video-controls-right {
            gap: 6px;
          }

          .premium-video-button {
            font-size: 12px;

            gap: 6px;
          }

          .premium-video-play {
            min-width: 70px;

            padding: 10px 9px;
          }

          .premium-video-volume {
            min-width: 44px;

            width: 44px;
            height: 44px;

            padding: 0;
          }

          .premium-video-volume span {
            display: none;
          }

          .premium-video-fullscreen {
            width: 44px;
            height: 44px;

            padding: 0;
          }

          .premium-video-error {
            gap: 10px;
          }

          .premium-video-error p {
            font-size: 14px;
          }
        }

        /* ======================================
           REDUCED MOTION SUPPORT
        ====================================== */

        @media (prefers-reduced-motion: reduce) {

          .premium-video-section *,
          .premium-video-section *::before,
          .premium-video-section *::after {
            animation: none !important;
            transition: none !important;
          }
        }

      `}</style>

      {/* ====================================
          MAIN VIDEO SECTION
      ==================================== */}

      <section
        className="premium-video-section"
        aria-labelledby="video-heading"
      >
        {/* Background Glow */}

        <div className="premium-video-glow" aria-hidden="true" />

        <div className="premium-video-container">
          {/* ==================================
              PREMIUM HEADER
          ================================== */}

          <div className="premium-video-header">
            {/* Original Video Badge */}

            <div className="premium-video-badge">
              <FaCrown aria-hidden="true" />

              <span>Video Collection</span>
            </div>

            {/* Original Video Heading */}

            <h2 id="video-heading" className="premium-video-heading">
              Watch Our{" "}
              <span className="premium-video-gold">Latest Collection</span>
            </h2>

            {/* Golden Divider */}

            <div className="premium-video-divider" aria-hidden="true">
              <span className="premium-video-diamond" />
            </div>
          </div>

          {/* ==================================
              PREMIUM VIDEO FRAME
          ================================== */}

          <div className="premium-video-frame">
            {/* Video Player */}

            <div className="premium-video-player">
              <div ref={videoRef} className="premium-video-embed" />

              {/* Loading Screen */}

              {!isReady && !hasError && (
                <div
                  className="premium-video-loading"
                  role="status"
                  aria-label="Loading video"
                >
                  <div className="premium-video-spinner" aria-hidden="true" />
                </div>
              )}

              {/* Error Screen */}

              {hasError && (
                <div className="premium-video-error" role="alert">
                  <FaYoutube aria-hidden="true" />

                  <p>Video is currently unavailable.</p>

                  <div className="premium-video-error-actions">
                    <button
                      type="button"
                      className="premium-video-retry"
                      onClick={retryVideo}
                    >
                      <FaRedoAlt size={13} aria-hidden="true" />
                      Retry
                    </button>

                    <a
                      href={VIDEO_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="premium-video-error-link"
                    >
                      Watch on YouTube
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* ==================================
                VIDEO PLAYER CONTROLS
            ================================== */}

            <div className="premium-video-controls">
              {/* Left Controls */}

              <div className="premium-video-controls-left">
                {/* Play And Pause */}

                <button
                  type="button"
                  onClick={togglePlay}
                  disabled={!isReady}
                  className="
                    premium-video-button
                    premium-video-play
                  "
                  aria-label={isPlaying ? "Pause video" : "Play video"}
                >
                  {isPlaying ? (
                    <FaPause size={13} aria-hidden="true" />
                  ) : (
                    <FaPlay size={13} aria-hidden="true" />
                  )}

                  <span>{isPlaying ? "Pause" : "Play"}</span>
                </button>

                {/* Mute And Unmute */}

                <button
                  type="button"
                  onClick={toggleMute}
                  disabled={!isReady}
                  className="
                    premium-video-button
                    premium-video-volume
                  "
                  aria-label={isMuted ? "Unmute video" : "Mute video"}
                >
                  {isMuted ? (
                    <FaVolumeMute size={17} aria-hidden="true" />
                  ) : (
                    <FaVolumeUp size={17} aria-hidden="true" />
                  )}

                  <span>{isMuted ? "Unmute" : "Mute"}</span>
                </button>
              </div>

              {/* Right Controls */}

              <div className="premium-video-controls-right">
                {/* Original YouTube Link */}

                <a
                  href={VIDEO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="premium-video-youtube"
                  aria-label="Watch on YouTube"
                >
                  <FaYoutube aria-hidden="true" />

                  <span>YouTube</span>
                </a>

                {/* Fullscreen Button */}

                <button
                  type="button"
                  onClick={handleFullscreen}
                  disabled={!isReady}
                  className="
                    premium-video-button
                    premium-video-fullscreen
                  "
                  aria-label="Enter fullscreen"
                >
                  <FaExpand size={17} aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Fullscreen Fallback */}

            {fullscreenError && (
              <p className="premium-video-message" role="status">
                Use the YouTube fullscreen control.
              </p>
            )}
          </div>

          {/* Bottom Golden Border */}

          <div className="premium-video-bottom" aria-hidden="true" />
        </div>
      </section>
    </>
  );
};

export default VideoSection;
