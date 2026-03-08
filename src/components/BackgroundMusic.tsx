import React, { useEffect, useRef, useState } from "react";

const BackgroundMusic: React.FC = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [muted, setMuted] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = new Audio("/music/romantic.mp3");
    audio.loop = true;
    audio.volume = 0.4;
    audioRef.current = audio;

    const tryPlay = () => {
      audio.play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    };

    tryPlay();

    // Fallback on first interaction (browsers block autoplay until user gesture)
    const onInteract = () => {
      if (!audioRef.current?.paused) return;
      tryPlay();
      window.removeEventListener("click", onInteract);
      window.removeEventListener("touchstart", onInteract);
    };
    window.addEventListener("click", onInteract);
    window.addEventListener("touchstart", onInteract);

    return () => {
      audio.pause();
      audio.src = "";
      window.removeEventListener("click", onInteract);
      window.removeEventListener("touchstart", onInteract);
    };
  }, []);

  const toggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    const audio = audioRef.current;
    if (!audio) return;
    if (muted) {
      audio.muted = false;
      if (audio.paused) audio.play().catch(() => {});
    } else {
      audio.muted = true;
    }
    setMuted((m) => !m);
  };

  return (
    <button
      onClick={toggle}
      title={muted ? "Unmute music" : "Mute music"}
      style={{
        position: "fixed",
        bottom: "1.2rem",
        right: "1.2rem",
        zIndex: 9999,
        width: "3rem",
        height: "3rem",
        borderRadius: "50%",
        border: "2px solid hsl(337 100% 70% / 0.5)",
        background: "rgba(255,255,255,0.9)",
        backdropFilter: "blur(12px)",
        boxShadow: muted
          ? "0 4px 14px rgba(0,0,0,0.12)"
          : "0 4px 20px hsl(337 100% 70% / 0.35)",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "1.25rem",
        transition: "transform 0.15s ease, box-shadow 0.2s ease",
        animation: !muted && playing ? "pulse-ring 2.5s ease-in-out infinite" : "none",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.13)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
    >
      {muted ? "🔇" : "🎵"}
    </button>
  );
};

export default BackgroundMusic;
