import React, { useEffect, useRef } from "react";

interface Heart {
  id: number;
  x: number;
  size: number;
  duration: number;
  delay: number;
  emoji: string;
}

const EMOJIS = ["❤️", "💕", "💗", "💖", "💝", "🌸", "✨"];

const FloatingHearts: React.FC<{ count?: number; dark?: boolean }> = ({ count = 12, dark = false }) => {
  const hearts: Heart[] = Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    size: 14 + Math.random() * 22,
    duration: 4 + Math.random() * 5,
    delay: Math.random() * 6,
    emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
  }));

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      {hearts.map((h) => (
        <span
          key={h.id}
          style={{
            position: "absolute",
            left: `${h.x}%`,
            bottom: "-40px",
            fontSize: `${h.size}px`,
            opacity: dark ? 0.55 : 0.7,
            animation: `float-up ${h.duration}s ease-in ${h.delay}s infinite`,
          }}
        >
          {h.emoji}
        </span>
      ))}
    </div>
  );
};

export default FloatingHearts;
