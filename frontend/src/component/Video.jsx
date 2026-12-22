import React, { useEffect, useRef, useState } from "react";
import {
  FaPlay,
  FaPause,
  FaVolumeUp,
  FaVolumeMute,
  FaExpand,
  FaCrown,
  FaYoutube,
} from "react-icons/fa";

// Load YouTube Player API

let youtubeApiPromise;

const loadYouTubeAPI = () => {
  if (window.YT?.Player) {
    return Promise.resolve(window.YT);
  }

  if (!youtubeApiPromise) {
    youtubeApiPromise = new Promise((resolve, reject) => {
      const previousCallback = window.onYouTubeIframeAPIReady;

      window.onYouTubeIframeAPIReady = () => {
        resolve(window.YT);
        previousCallback?.();
      };

      const existingScript = document.querySelector(
        'script[src="https://www.youtube.com/iframe_api"]'
      );

      const script = existingScript || document.createElement("script");

      script.addEventListener(
        "error",
        () => {
          youtubeApiPromise = null;
          reject(new Error("YouTube API failed to load"));
        },
        { once: true }
      );

      if (!existingScript) {
        script.src = "https://www.youtube.com/iframe_api";
        script.async = true;
        document.head.appendChild(script);
      }
    });
  }

  return youtubeApiPromise;
};

const VideoSection = () => {
  const videoRef = useRef(null);
  const playerRef = useRef(null);

  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [hasError, setHasError] = useState(false);

  // Original YouTube Video ID
  const videoId = "gGnGSKKsATM";

  useEffect(() => {
    let cancelled = false;
    let player;
    let syncTimer;

    const initializePlayer = async () => {
      try {
        const YT = await loadYouTubeAPI();

        if (cancelled || !videoRef.current) return;

        const playerElement = document.createElement("div");

        videoRef.current.replaceChildren(playerElement);

        player = new YT.Player(playerElement, {
          width: "100%",
          height: "100%",
          videoId: videoId,

          playerVars: {
            autoplay: 0,
            controls: 1,
            playsinline: 1,
            rel: 0,
            fs: 1,
            origin: window.location.origin,
          },

          events: {
            onReady: (event) => {
              if (cancelled) return;

              playerRef.current = event.target;

              event.target.mute();

              setIsMuted(true);
              setIsReady(true);

              syncTimer = window.setInterval(() => {
                if (playerRef.current?.isMuted) {
                  setIsMuted(playerRef.current.isMuted());
                }
              }, 500);
            },

            onStateChange: (event) => {
              if (cancelled) return;

              setIsPlaying(
                event.data === YT.PlayerState.PLAYING
              );
            },

            onError: () => {
              if (!cancelled) {
                setHasError(true);
                setIsReady(false);
              }
            },
          },
        });
      } catch (error) {
        if (!cancelled) {
          setHasError(true);
        }
      }
    };

    initializePlayer();

    return () => {
      cancelled = true;

      window.clearInterval(syncTimer);

      if (player?.destroy) {
        player.destroy();
      }

      playerRef.current = null;
    };
  }, []);

  // Toggle Mute / Unmute

  const toggleMute = () => {
    if (!playerRef.current || !isReady) return;

    if (playerRef.current.isMuted()) {
      playerRef.current.unMute();

      if (playerRef.current.getVolume() === 0) {
        playerRef.current.setVolume(70);
      }

      setIsMuted(false);
    } else {
      playerRef.current.mute();
      setIsMuted(true);
    }
  };

  // Toggle Play / Pause

  const togglePlay = () => {
    if (!playerRef.current || !isReady) return;

    if (isPlaying) {
      playerRef.current.pauseVideo();
    } else {
      playerRef.current.playVideo();
    }
  };

  // Fullscreen Video

  const handleFullscreen = async () => {
    if (!playerRef.current) return;

    const iframe = playerRef.current.getIframe();

    try {
      if (iframe.requestFullscreen) {
        await iframe.requestFullscreen();
      } else if (iframe.webkitRequestFullscreen) {
        iframe.webkitRequestFullscreen();
      } else {
        window.open(
          `https://www.youtube.com/watch?v=${videoId}`,
          "_blank",
          "noopener,noreferrer"
        );
      }
    } catch {
      console.warn("Use the YouTube fullscreen control.");
    }
  };

  return (
    <>
      {/* Premium Custom CSS */}

      <style>{`
        .premium-video-section {
          position: relative;
          isolation: isolate;
          overflow: hidden;

          width: 100%;
          padding: 80px 20px;

          background: linear-gradient(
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

        /* Golden Ambient Background */

        .premium-video-section::before {
          content: "";
          position: absolute;
          top: -300px;
          left: -250px;

          width: 750px;
          height: 750px;
          border-radius: 50%;

          background: radial-gradient(
            circle,
            rgba(212, 175, 55, 0.12),
            transparent 70%
          );

          pointer-events: none;
          z-index: -1;
        }

        .premium-video-section::after {
          content: "";
          position: absolute;
          bottom: -300px;
          right: -250px;

          width: 750px;
          height: 750px;
          border-radius: 50%;

          background: radial-gradient(
            circle,
            rgba(212, 175, 55, 0.10),
            transparent 70%
          );

          pointer-events: none;
          z-index: -1;
        }

        /* Main Container */

        .premium-video-container {
          position: relative;

          width: 100%;
          max-width: 1050px;
          margin: 0 auto;

          z-index: 1;
        }

        /* Header */

        .premium-video-header {
          margin-bottom: 45px;
          text-align: center;

          animation: premiumVideoEntry 0.8s ease both;
        }

        @keyframes premiumVideoEntry {
          from {
            opacity: 0;
            transform: translateY(30px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Premium Badge */

        .premium-video-badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 11px;

          padding: 10px 23px;
          margin-bottom: 22px;

          color: #f5d779;

          font-size: 11px;
          font-weight: 600;
          letter-spacing: 3px;
          text-transform: uppercase;

          background: rgba(212, 175, 55, 0.075);

          border: 1px solid rgba(212, 175, 55, 0.3);
          border-radius: 50px;

          backdrop-filter: blur(15px);
          -webkit-backdrop-filter: blur(15px);

          box-shadow:
            0 5px 18px rgba(212, 175, 55, 0.05);
        }

        .premium-video-badge svg {
          color: #f5d779;
          font-size: 17px;

          animation: premiumVideoCrown 3s ease-in-out infinite;
        }

        @keyframes premiumVideoCrown {
          0%, 100% {
            opacity: 0.7;
            transform: scale(1);
          }

          50% {
            opacity: 1;
            transform: scale(1.13);
          }
        }

        /* Premium Heading */

        .premium-video-heading {
          margin: 0;

          color: #ffffff;

          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(32px, 4vw, 52px);
          font-weight: 500;
          line-height: 1.35;
          letter-spacing: -0.8px;

          text-align: center;
          text-wrap: balance;
        }

        .premium-video-gold {
          background: linear-gradient(
            110deg,
            #b98a27,
            #f5d779,
            #fff0b3,
            #d4af37,
            #f5d779
          );

          background-size: 200% auto;

          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;

          animation: premiumVideoGold 7s linear infinite;
        }

        @keyframes premiumVideoGold {
          from {
            background-position: 0% center;
          }

          to {
            background-position: 200% center;
          }
        }

        /* Golden Divider */

        .premium-video-divider {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 14px;

          margin-top: 25px;
        }

        .premium-video-divider-left {
          width: 130px;
          height: 1px;

          background: linear-gradient(
            90deg,
            transparent,
            #d4af37
          );
        }

        .premium-video-divider-right {
          width: 130px;
          height: 1px;

          background: linear-gradient(
            90deg,
            #d4af37,
            transparent
          );
        }

        .premium-video-diamond {
          width: 9px;
          height: 9px;

          background: #f5d779;
          transform: rotate(45deg);

          box-shadow:
            0 0 15px rgba(212, 175, 55, 0.65);
        }

        /* Video Card */

        .premium-video-card {
          position: relative;
          isolation: isolate;
          overflow: hidden;

          width: 100%;
          padding: 8px;

          border-radius: 26px;

          background: linear-gradient(
            145deg,
            #242424,
            #111111,
            #080808
          );

          border: 1px solid rgba(212, 175, 55, 0.4);

          box-shadow:
            0 25px 70px rgba(0, 0, 0, 0.65),
            0 0 35px rgba(212, 175, 55, 0.08),
            inset 0 1px 0 rgba(255, 255, 255, 0.05);

          transition:
            border-color 0.4s ease,
            box-shadow 0.4s ease;

          animation: premiumVideoEntry 0.9s ease both;
        }

        .premium-video-card:hover {
          border-color: rgba(245, 215, 121, 0.75);

          box-shadow:
            0 30px 80px rgba(0, 0, 0, 0.7),
            0 0 40px rgba(212, 175, 55, 0.15);
        }

        /* Golden Top Border */

        .premium-video-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 50%;

          transform: translateX(-50%);

          width: 80%;
          height: 2px;

          background: linear-gradient(
            90deg,
            transparent,
            #b8860b,
            #f5d779,
            #b8860b,
            transparent
          );

          box-shadow:
            0 0 18px rgba(212, 175, 55, 0.35);

          pointer-events: none;
          z-index: 2;
        }

        /* Responsive 16:9 Video */

        .premium-video-frame {
          position: relative;
          overflow: hidden;

          width: 100%;
          aspect-ratio: 16 / 9;

          border-radius: 19px;
          background: #000000;
        }

        .premium-youtube-player {
          position: absolute;
          inset: 0;

          width: 100%;
          height: 100%;
        }

        .premium-youtube-player iframe {
          display: block;

          width: 100%;
          height: 100%;

          border: none;
        }

        /* Loading Animation */

        .premium-video-loading {
          position: absolute;
          inset: 0;

          display: flex;
          align-items: center;
          justify-content: center;

          background: #080808;
          color: #f5d779;

          pointer-events: none;
          z-index: 1;
        }

        .premium-video-spinner {
          width: 45px;
          height: 45px;
          border-radius: 50%;

          border: 3px solid rgba(212, 175, 55, 0.2);
          border-top-color: #f5d779;

          animation: premiumVideoSpin 1s linear infinite;
        }

        @keyframes premiumVideoSpin {
          to {
            transform: rotate(360deg);
          }
        }

        /* Premium Controls */

        .premium-video-controls {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 18px;

          padding: 18px 14px 10px;
        }

        .premium-video-control-group {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        /* Control Button */

        .premium-video-button {
          position: relative;
          isolation: isolate;
          overflow: hidden;

          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;

          min-height: 44px;
          padding: 12px 20px;

          border-radius: 50px;

          color: #f5d779;
          font-size: 13px;
          font-weight: 600;

          background: rgba(212, 175, 55, 0.075);

          border: 1px solid rgba(212, 175, 55, 0.3);

          cursor: pointer;

          transition:
            transform 0.35s ease,
            color 0.35s ease,
            box-shadow 0.35s ease;
        }

        .premium-video-button:hover:not(:disabled) {
          color: #111111;

          background: linear-gradient(
            135deg,
            #fff0b3,
            #d4af37
          );

          transform: translateY(-3px);

          box-shadow:
            0 6px 22px rgba(212, 175, 55, 0.25);
        }

        .premium-video-button:active:not(:disabled) {
          transform: scale(0.96);
        }

        .premium-video-button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .premium-video-button:focus-visible {
          outline: 2px solid #f5d779;
          outline-offset: 4px;
        }

        /* Golden Play Button */

        .premium-video-play {
          color: #111111;

          background: linear-gradient(
            120deg,
            #c99b32,
            #f5d779,
            #d4af37
          );

          border: 1px solid rgba(255, 230, 152, 0.65);

          box-shadow:
            0 5px 18px rgba(212, 175, 55, 0.18);
        }

        /* Fullscreen Button */

        .premium-video-fullscreen {
          width: 46px;
          height: 46px;
          padding: 0;
          border-radius: 50%;
        }

        /* YouTube Link */

        .premium-video-youtube {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;

          color: #e5e5e5;
          font-size: 14px;
          font-weight: 500;

          text-decoration: none;

          transition: color 0.3s ease;
        }

        .premium-video-youtube svg {
          color: #ff3535;
          font-size: 26px;
        }

        .premium-video-youtube:hover {
          color: #f5d779;
        }

        /* Error Message */

        .premium-video-error {
          position: absolute;
          inset: 0;

          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 15px;

          padding: 20px;

          color: #d4d4d4;
          background: #101010;
          text-align: center;
        }

        .premium-video-error a {
          color: #f5d779;
          text-decoration: underline;
        }

        /* Bottom Golden Border */

        .premium-video-bottom {
          width: 100%;
          height: 1px;

          margin-top: 55px;

          background: linear-gradient(
            90deg,
            transparent,
            rgba(212, 175, 55, 0.2),
            rgba(212, 175, 55, 0.65),
            rgba(212, 175, 55, 0.2),
            transparent
          );
        }

        /* Tablet Responsive */

        @media (max-width: 1024px) {
          .premium-video-section {
            padding: 60px 20px;
          }

          .premium-video-heading {
            font-size: 42px;
          }

          .premium-video-card {
            border-radius: 22px;
          }

          .premium-video-frame {
            border-radius: 16px;
          }
        }

        /* Mobile Responsive */

        @media (max-width: 768px) {
          .premium-video-section {
            padding: 45px 14px;
          }

          .premium-video-header {
            margin-bottom: 32px;
          }

          .premium-video-badge {
            padding: 9px 17px;
            margin-bottom: 18px;

            font-size: 10px;
            letter-spacing: 2px;
          }

          .premium-video-heading {
            font-size: 31px;
            line-height: 1.4;
          }

          .premium-video-divider {
            margin-top: 20px;
          }

          .premium-video-divider-left,
          .premium-video-divider-right {
            width: 80px;
          }

          .premium-video-card {
            padding: 5px;
            border-radius: 18px;
          }

          .premium-video-frame {
            border-radius: 14px;
          }

          .premium-video-controls {
            gap: 10px;
            padding: 14px 8px 9px;
          }

          .premium-video-control-group {
            gap: 8px;
          }

          .premium-video-button {
            gap: 7px;
            padding: 10px 14px;
            font-size: 12px;
            min-height: 42px;
          }

          .premium-video-fullscreen {
            width: 42px;
            height: 42px;
            padding: 0;
          }

          .premium-video-youtube span {
            display: none;
          }

          .premium-video-youtube svg {
            font-size: 24px;
          }

          .premium-video-bottom {
            margin-top: 35px;
          }
        }

        /* Small Mobile Devices */

        @media (max-width: 400px) {
          .premium-video-section {
            padding: 35px 9px;
          }

          .premium-video-heading {
            font-size: 26px;
          }

          .premium-video-button {
            padding: 10px 12px;
            font-size: 11px;
          }

          .premium-video-fullscreen {
            width: 40px;
            height: 40px;
            padding: 0;
          }

          .premium-video-controls {
            flex-wrap: wrap;
          }

          .premium-video-control-group {
            gap: 6px;
          }
        }

        /* Accessibility */

        @media (prefers-reduced-motion: reduce) {
          .premium-video-section *,
          .premium-video-section *::before,
          .premium-video-section *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      {/* Main Video Section */}

      <section
        className="premium-video-section"
        aria-labelledby="video-heading"
      >
        <div className="premium-video-container">

          {/* Premium Header */}

          <div className="premium-video-header">

            {/* Premium Crown Badge */}

            <div className="premium-video-badge">
              <FaCrown aria-hidden="true" />

              <span>Video Collection</span>
            </div>

            {/* Original Heading */}

            <h2
              id="video-heading"
              className="premium-video-heading"
            >
              Watch Our{" "}
              <span className="premium-video-gold">
                Latest Collection
              </span>
            </h2>

            {/* Golden Divider */}

            <div
              className="premium-video-divider"
              aria-hidden="true"
            >
              <div className="premium-video-divider-left"></div>

              <div className="premium-video-diamond"></div>

              <div className="premium-video-divider-right"></div>
            </div>

          </div>

          {/* Premium Video Card */}

          <div className="premium-video-card">

            {/* Video Container */}

            <div className="premium-video-frame">

              {/* YouTube Player */}

              <div
                ref={videoRef}
                className="premium-youtube-player"
              ></div>

              {/* Loading Spinner */}

              {!isReady && !hasError && (
                <div
                  className="premium-video-loading"
                  role="status"
                  aria-label="Loading video"
                >
                  <div className="premium-video-spinner"></div>
                </div>
              )}

              {/* Error Handling */}

              {hasError && (
                <div className="premium-video-error">
                  <p>Video is currently unavailable.</p>

                  <a
                    href={`https://www.youtube.com/watch?v=${videoId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Watch on YouTube
                  </a>
                </div>
              )}

            </div>

            {/* Custom Video Controls */}

            <div className="premium-video-controls">

              {/* Left Controls */}

              <div className="premium-video-control-group">

                {/* Play Pause Button */}

                <button
                  type="button"
                  onClick={togglePlay}
                  disabled={!isReady}
                  className="premium-video-button premium-video-play"
                  aria-label={isPlaying ? "Pause video" : "Play video"}
                >
                  {isPlaying ? (
                    <FaPause size={13} />
                  ) : (
                    <FaPlay size={13} />
                  )}

                  <span>
                    {isPlaying ? "Pause" : "Play"}
                  </span>
                </button>

                {/* Mute Unmute Button */}

                <button
                  type="button"
                  onClick={toggleMute}
                  disabled={!isReady}
                  className="premium-video-button"
                  aria-label={isMuted ? "Unmute video" : "Mute video"}
                >
                  {isMuted ? (
                    <FaVolumeMute size={17} />
                  ) : (
                    <FaVolumeUp size={17} />
                  )}

                  <span>
                    {isMuted ? "Unmute" : "Mute"}
                  </span>
                </button>

              </div>

              {/* Right Controls */}

              <div className="premium-video-control-group">

                {/* YouTube Link */}

                <a
                  href={`https://www.youtube.com/watch?v=${videoId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="premium-video-youtube"
                  aria-label="Watch on YouTube"
                >
                  <FaYoutube />

                  <span>YouTube</span>
                </a>

                {/* Fullscreen Button */}

                <button
                  type="button"
                  onClick={handleFullscreen}
                  disabled={!isReady}
                  className="premium-video-button premium-video-fullscreen"
                  aria-label="Enter fullscreen"
                >
                  <FaExpand size={17} />
                </button>

              </div>

            </div>

          </div>

          {/* Bottom Golden Border */}

          <div
            className="premium-video-bottom"
            aria-hidden="true"
          ></div>

        </div>
      </section>
    </>
  );
};

export default VideoSection;