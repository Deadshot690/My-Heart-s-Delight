import React, { useEffect, useState } from "react";

interface Piece {
  id: number;
  x: number;
  color: string;
  size: number;
  duration: number;
  delay: number;
  shape: string;
}

const COLORS = [
  "hsl(337,100%,70%)",
  "hsl(44,100%,70%)",
  "hsl(282,37%,79%)",
  "hsl(340,100%,85%)",
  "#fff",
  "hsl(200,80%,70%)",
];
const SHAPES = ["●", "★", "♥", "◆", "▲"];

const Confetti: React.FC = () => {
  const [pieces, setPieces] = useState<Piece[]>([]);

  useEffect(() => {
    const p: Piece[] = Array.from({ length: 60 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      size: 10 + Math.random() * 16,
      duration: 2.5 + Math.random() * 3,
      delay: Math.random() * 2,
      shape: SHAPES[Math.floor(Math.random() * SHAPES.length)],
    }));
    setPieces(p);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-10">
      {pieces.map((p) => (
        <span
          key={p.id}
          style={{
            position: "absolute",
            left: `${p.x}%`,
            top: "-30px",
            fontSize: `${p.size}px`,
            color: p.color,
            animation: `confetti-fall ${p.duration}s ease-in ${p.delay}s infinite`,
          }}
        >
          {p.shape}
        </span>
      ))}
    </div>
  );
};

export default Confetti;
