import React, { useEffect, useRef } from "react";

interface CursorHeart {
  id: number;
  x: number;
  y: number;
}

const CursorTrail: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef(0);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    const onMove = (e: MouseEvent | TouchEvent) => {
      const x = "touches" in e ? e.touches[0].clientX : e.clientX;
      const y = "touches" in e ? e.touches[0].clientY : e.clientY;

      if (!containerRef.current) return;
      const heart = document.createElement("span");
      heart.textContent = "💕";
      heart.style.cssText = `
        position:fixed;left:${x - 8}px;top:${y - 8}px;
        font-size:16px;pointer-events:none;z-index:9999;
        animation:cursor-heart 0.8s ease-out forwards;
      `;
      containerRef.current.appendChild(heart);
      setTimeout(() => heart.remove(), 800);
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("touchmove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("touchmove", onMove);
    };
  }, []);

  return <div ref={containerRef} className="pointer-events-none fixed inset-0 z-[9999]" />;
};

export default CursorTrail;
