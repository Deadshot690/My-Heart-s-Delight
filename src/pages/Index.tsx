import React, { useState, useEffect, useCallback } from "react";
import FloatingHearts from "@/components/FloatingHearts";
import Confetti from "@/components/Confetti";
import CursorTrail from "@/components/CursorTrail";

import coupleQuestion from "@/assets/couple-question.png";
import coupleHug from "@/assets/couple-hug.png";
import angryCat from "@/assets/angry-cat.png";
import girlFlowers from "@/assets/girl-flowers.png";
import girlCrown from "@/assets/girl-crown.png";
import selfHug from "@/assets/self-hug.png";
import loveLetter from "@/assets/love-letter.png";
import coupleFinal from "@/assets/couple-final.png";
import giftBox from "@/assets/gift-box.png";

import photoS1 from "@/assets/photo-s1.jpeg";
import photoS2 from "@/assets/photo-s2.jpeg";
import photoS3 from "@/assets/photo-s3.jpeg";
import photoS4 from "@/assets/photo-s4.jpeg";
import photoS5 from "@/assets/photo-s5.jpeg";
import photoS6 from "@/assets/photo-s6.jpeg";
import photoS7 from "@/assets/photo-s7.jpeg";
import photoS8 from "@/assets/photo-s8.jpeg";
import photoS9 from "@/assets/photo-s9.jpeg";
import photoS10 from "@/assets/photo-s10.jpeg";

type Scene =
  | "landing"
  | "question"
  | "no-reaction"
  | "yes-reaction"
  | "mirror"
  | "gifts"
  | "gift-bouquet"
  | "gift-letter"
  | "gift-photos"
  | "gift-hug"
  | "reveal"
  | "womens-day"
  | "womens-day-msg"
  | "final";

// ── Shared pink pill button ──────────────────────────────────
const PinkBtn: React.FC<{
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
}> = ({ onClick, children, className = "" }) => (
  <button
    onClick={onClick}
    className={`btn-cute btn-pink ${className}`}
  >
    {children}
  </button>
);

// ── Scene wrapper ────────────────────────────────────────────
const SceneWrapper: React.FC<{
  children: React.ReactNode;
  bg?: string;
  dark?: boolean;
}> = ({ children, bg, dark }) => (
  <div
    className="scene animate-fade-in"
    style={
      dark
        ? { background: "#000" }
        : bg
        ? { background: bg }
        : { background: "#fff" }
    }
  >
    {children}
  </div>
);

// ════════════════════════════════════════════════════════════
// 1️⃣  LANDING — cinematic black, auto-advance
// ════════════════════════════════════════════════════════════
const LandingScene: React.FC<{ onNext: () => void }> = ({ onNext }) => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setStep(1), 600);
    const t2 = setTimeout(() => setStep(2), 1600);
    const t3 = setTimeout(() => onNext(), 3600);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onNext]);

  return (
    <SceneWrapper dark>
      <FloatingHearts count={6} dark />
      <div className="text-center z-10 px-6">
        {step >= 1 && (
          <p
            className="animate-fade-in-up font-fredoka text-3xl sm:text-4xl md:text-5xl"
            style={{ color: "hsl(var(--pink-hot))" }}
          >
            For the girl who owns my heart
          </p>
        )}
        {step >= 2 && (
          <p
            className="animate-fade-in-up font-handwritten text-2xl sm:text-3xl mt-4"
            style={{ color: "hsl(var(--gold))" }}
          >
            this one's just for you 🌸
          </p>
        )}
      </div>
    </SceneWrapper>
  );
};

// ════════════════════════════════════════════════════════════
// 2️⃣  QUESTION — white bg, couple image, YES/NO buttons
// ════════════════════════════════════════════════════════════
const QuestionScene: React.FC<{ onYes: () => void; onNo: () => void }> = ({ onYes, onNo }) => (
  <SceneWrapper>
    <FloatingHearts count={6} />
    <div className="z-10 flex flex-col items-center text-center px-6 w-full max-w-sm">
      <h2
        className="font-fredoka text-2xl sm:text-3xl mb-1 animate-fade-in-up"
        style={{ color: "hsl(330,40%,20%)" }}
      >
        hey! i made something for you
      </h2>
      <p
        className="font-poppins font-semibold text-base mb-6 animate-fade-in-up"
        style={{ color: "hsl(330,40%,30%)", animationDelay: "0.1s" }}
      >
        do you wanna see??
      </p>
      <img
        src={coupleQuestion}
        alt="cute couple"
        className="w-56 sm:w-64 mb-8 animate-scale-bounce drop-shadow-lg"
      />
      <div className="flex gap-5 justify-center">
        <button
          onClick={onYes}
          className="btn-cute"
          style={{
            background: "hsl(var(--pink-hot))",
            color: "#fff",
            minWidth: "120px",
            fontSize: "1.3rem",
          }}
        >
          YES
        </button>
        <button
          onClick={onNo}
          className="btn-cute"
          style={{
            background: "hsl(var(--pink-hot))",
            color: "#fff",
            minWidth: "120px",
            fontSize: "1.3rem",
          }}
        >
          NO
        </button>
      </div>
    </div>
  </SceneWrapper>
);

// ════════════════════════════════════════════════════════════
// 3️⃣  NO REACTION — white bg, big cat image, TRY AGAIN
// ════════════════════════════════════════════════════════════
const NoScene: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [shake, setShake] = useState(false);
  useEffect(() => {
    setShake(true);
    const t = setTimeout(() => setShake(false), 600);
    return () => clearTimeout(t);
  }, []);

  return (
    <SceneWrapper>
      <div className={`z-10 flex flex-col items-center text-center px-6 w-full max-w-sm ${shake ? "animate-shake" : ""}`}>
        <img
          src={angryCat}
          alt="angry cat with knife"
          className="w-56 sm:w-72 mb-8 animate-scale-bounce drop-shadow-xl"
        />
        <button
          onClick={onBack}
          className="btn-cute"
          style={{
            background: "hsl(var(--pink-hot))",
            color: "#fff",
            minWidth: "160px",
            fontSize: "1.3rem",
          }}
        >
          TRY AGAIN
        </button>
      </div>
    </SceneWrapper>
  );
};

// ════════════════════════════════════════════════════════════
// 4️⃣  YES — "That's a goodgirl", couple kiss, NEXT
// ════════════════════════════════════════════════════════════
const YesScene: React.FC<{ onNext: () => void }> = ({ onNext }) => (
  <SceneWrapper>
    <FloatingHearts count={10} />
    <div className="z-10 flex flex-col items-center text-center px-6 w-full max-w-sm">
      <h2
        className="font-fredoka text-3xl sm:text-4xl mb-4 animate-fade-in-up"
        style={{ color: "hsl(var(--pink-hot))" }}
      >
        That's a goodgirl
      </h2>
      <img
        src={coupleHug}
        alt="couple kissing"
        className="w-56 sm:w-64 mb-8 animate-scale-bounce drop-shadow-lg"
      />
      <button
        onClick={onNext}
        className="btn-cute"
        style={{
          background: "hsl(var(--pink-hot))",
          color: "#fff",
          minWidth: "160px",
          fontSize: "1.3rem",
        }}
      >
        NEXT
      </button>
    </div>
  </SceneWrapper>
);

// ════════════════════════════════════════════════════════════
// 5️⃣  MIRROR — bold typography, "STRONGEST" in pink, white bg
// ════════════════════════════════════════════════════════════
const MirrorScene: React.FC<{ onNext: () => void }> = ({ onNext }) => (
  <SceneWrapper>
    <div className="z-10 flex flex-col items-start px-8 w-full max-w-lg">
      <div className="font-fredoka leading-none mb-2 animate-fade-in-up" style={{ color: "hsl(330,25%,18%)" }}>
        <div style={{ fontSize: "clamp(3rem, 12vw, 5.5rem)", lineHeight: 1.05 }}>
          MIRROR
        </div>
        <div style={{ fontSize: "clamp(2.5rem, 10vw, 4.5rem)", lineHeight: 1.05 }}>
          MIRROR
        </div>
        <div style={{ fontSize: "clamp(2rem, 8vw, 3.5rem)", lineHeight: 1.1 }}>
          ON THE WALL
        </div>
        <div style={{ fontSize: "clamp(1.8rem, 7vw, 3rem)", lineHeight: 1.1 }}>
          WHO IS THE
        </div>
        <div
          style={{
            fontSize: "clamp(2.5rem, 10vw, 5rem)",
            lineHeight: 1.05,
            color: "hsl(var(--pink-hot))",
          }}
        >
          STRONGEST
        </div>
        <div style={{ fontSize: "clamp(1.8rem, 7vw, 3rem)", lineHeight: 1.1 }}>
          —OF—
        </div>
        <div style={{ fontSize: "clamp(2rem, 8vw, 3.5rem)", lineHeight: 1.1 }}>
          THEM ALL?
        </div>
      </div>

      <div className="flex flex-col items-end w-full mt-4 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
        <p
          className="font-poppins font-semibold text-base mb-2"
          style={{ color: "hsl(330,25%,18%)" }}
        >
          lets find out
        </p>
        <button
          onClick={onNext}
          className="btn-cute"
          style={{
            background: "hsl(10,60%,30%)",
            color: "#fff",
            minWidth: "130px",
            fontSize: "1.2rem",
          }}
        >
          NEXT
        </button>
      </div>
    </div>
  </SceneWrapper>
);

// ════════════════════════════════════════════════════════════
// 6️⃣  GIFTS — white bg, "GIFT FOR YOU", 4 pink gift boxes
// ════════════════════════════════════════════════════════════
const GIFT_ITEMS: { label: string; scene: Scene }[] = [
  { label: "Virtual Bouquet", scene: "gift-bouquet" },
  { label: "Love Letter",     scene: "gift-letter"  },
  { label: "Memory Photos",   scene: "gift-photos"  },
  { label: "Cute Surprise",   scene: "gift-hug"     },
];

const GiftsScene: React.FC<{
  onSelect: (s: Scene) => void;
  onContinue: () => void;
  opened: Set<Scene>;
  onOpened: (s: Scene) => void;
}> = ({ onSelect, onContinue, opened, onOpened }) => {

  const handleSelect = (s: Scene) => {
    onOpened(s);
    onSelect(s);
  };

  const allOpened = opened.size >= 4;

  return (
    <SceneWrapper>
      <FloatingHearts count={6} />
      <div className="z-10 flex flex-col items-center w-full max-w-sm px-6">
        <h2
          className="font-fredoka text-3xl sm:text-4xl mb-6 animate-fade-in-up"
          style={{ color: "hsl(var(--pink-hot))" }}
        >
          GIFT FOR YOU
        </h2>

        <div className="grid grid-cols-2 gap-5 w-full mb-6">
          {GIFT_ITEMS.map((g, i) => (
            <button
              key={g.scene}
              onClick={() => handleSelect(g.scene)}
              className="flex flex-col items-center animate-fade-in-up relative"
              style={{ animationDelay: `${0.1 * i}s`, background: "transparent", border: "none" }}
            >
              <div
                className={`relative transition-transform duration-200 ${
                  opened.has(g.scene) ? "opacity-60 scale-95" : "hover:scale-110 animate-wiggle"
                }`}
              >
                <img
                  src={giftBox}
                  alt="gift box"
                  className="w-32 sm:w-36 drop-shadow-md"
                />
                {opened.has(g.scene) && (
                  <span
                    className="absolute top-1 right-1 text-lg font-fredoka"
                    style={{ color: "hsl(var(--pink-hot))" }}
                  >
                    ✓
                  </span>
                )}
              </div>
            </button>
          ))}
        </div>

        {allOpened ? (
          <button
            onClick={onContinue}
            className="btn-cute animate-scale-bounce w-full"
            style={{ background: "hsl(var(--pink-hot))", color: "#fff", fontSize: "1.2rem" }}
          >
            Continue 💗
          </button>
        ) : (
          <p
            className="font-poppins text-xs animate-fade-in"
            style={{ color: "hsl(330,30%,50%)" }}
          >
            Tap each gift to open ({4 - opened.size} remaining) ✨
          </p>
        )}
      </div>
    </SceneWrapper>
  );
};

// ════════════════════════════════════════════════════════════
// 🎁 GIFT 1 — Bouquet: shiba + italic pink text, white bg
// ════════════════════════════════════════════════════════════
const GiftBouquetScene: React.FC<{ onBack: () => void }> = ({ onBack }) => (
  <SceneWrapper>
    <FloatingHearts count={10} />
    <div className="z-10 flex flex-col sm:flex-row items-center gap-6 px-8 w-full max-w-lg animate-fade-in-up">
      {/* Text left */}
      <div className="flex-1 text-left">
        <p
          className="font-handwritten text-xl sm:text-2xl leading-relaxed"
          style={{ color: "hsl(var(--pink-hot))" }}
        >
          Hey love,<br />
          I'm sending you this little<br />
          virtual bouquet. I wish I<br />
          could hand you real<br />
          flowers myself, but until I<br />
          get to see you again, let<br />
          these carry a little bit of<br />
          my warmth to you.
        </p>
      </div>
      {/* Image right */}
      <div className="flex flex-col items-center gap-4">
        <img
          src={girlFlowers}
          alt="shiba with flowers"
          className="w-44 sm:w-52 drop-shadow-lg animate-wiggle"
        />
        <button
          onClick={onBack}
          className="btn-cute"
          style={{ background: "hsl(var(--pink-hot))", color: "#fff", minWidth: "120px" }}
        >
          BACK
        </button>
      </div>
    </div>
  </SceneWrapper>
);

// ════════════════════════════════════════════════════════════
// 💌 GIFT 2 — Love Letter: blue envelope + letter text
// ════════════════════════════════════════════════════════════
const GiftLetterScene: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setOpen(true), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <SceneWrapper>
      <FloatingHearts count={8} />
      <div className="z-10 flex flex-col sm:flex-row items-center gap-6 px-8 w-full max-w-lg animate-fade-in-up">
        {/* Letter text */}
        {open && (
          <div className="flex-1 text-center animate-fade-in-up">
            <p
              className="font-handwritten leading-relaxed"
              style={{ color: "hsl(330,40%,25%)", fontSize: "1.1rem" }}
            >
              I just want you to know<br />
              how special you are to me.<br />
              You make my life brighter,<br />
              warmer, and happier.<br />
              No matter what happens,<br />
              <span style={{ color: "hsl(var(--pink-hot))", fontSize: "1.2rem" }}>
                I will always choose you. 💗
              </span>
            </p>
          </div>
        )}
        {/* Envelope image */}
        <div className="flex flex-col items-center gap-4">
          <img
            src={loveLetter}
            alt="love letter"
            className={`w-40 sm:w-48 drop-shadow-lg transition-all duration-700 ${open ? "scale-110" : "scale-100"}`}
          />
          <button
            onClick={onBack}
            className="btn-cute"
            style={{ background: "hsl(var(--pink-hot))", color: "#fff", minWidth: "120px" }}
          >
            BACK
          </button>
        </div>
      </div>
    </SceneWrapper>
  );
};

// ════════════════════════════════════════════════════════════
// 📸 GIFT 3 — Memory Photos: real photo polaroid cards
// ════════════════════════════════════════════════════════════
const REAL_PHOTOS = [
  { src: photoS8, caption: "Us 🎬", rotate: "-4deg" },
  { src: photoS6, caption: "My fav people 💕", rotate: "3deg" },
  { src: photoS1, caption: "Night lights ✨", rotate: "-2deg" },
  { src: photoS10, caption: "Queen 👸", rotate: "5deg" },
  { src: photoS4, caption: "Cutest smile 🎀", rotate: "-5deg" },
  { src: photoS2, caption: "Just you 💗", rotate: "2deg" },
  { src: photoS7, caption: "Glowing 🌟", rotate: "-3deg" },
  { src: photoS5, caption: "Silly 🤭", rotate: "4deg" },
  { src: photoS9, caption: "Dream girl 🖤", rotate: "-2deg" },
  { src: photoS3, caption: "Will you? 😆", rotate: "3deg" },
];

const PolaroidCard: React.FC<{ src: string; caption: string; rotate: string; delay: number }> = ({
  src, caption, rotate, delay,
}) => {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onTouchStart={() => setHovered((v) => !v)}
      onTouchEnd={() => setTimeout(() => setHovered(false), 800)}
      className="cursor-pointer animate-fade-in-up"
      style={{
        animationDelay: `${delay}s`,
        position: "relative",
        zIndex: hovered ? 20 : 1,
        transform: hovered
          ? "scale(1.18) rotate(0deg) translateY(-18px)"
          : `rotate(${rotate})`,
        transition: "transform 0.38s cubic-bezier(.17,.67,.35,1.4), box-shadow 0.3s ease",
        width: "clamp(160px, 18vw, 260px)",
        flexShrink: 0,
      }}
    >
      <div
        className="bg-white"
        style={{
          padding: "7px 7px 36px",
          borderRadius: "4px",
          boxShadow: hovered
            ? "0 28px 56px rgba(255,80,150,0.38), 0 8px 24px rgba(0,0,0,0.2)"
            : "0 4px 16px rgba(0,0,0,0.2)",
          transition: "box-shadow 0.3s ease",
        }}
      >
        <img
          src={src}
          alt={caption}
          className="w-full object-cover block"
          style={{ aspectRatio: "1/1", borderRadius: "2px" }}
        />
        <p
          className="font-handwritten text-center"
          style={{
            marginTop: "6px",
            fontSize: "clamp(0.65rem, 1.4vw, 0.82rem)",
            color: "hsl(330,40%,30%)",
            lineHeight: 1.2,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {caption}
        </p>
      </div>
      {hovered && (
        <span className="absolute -top-3 -right-2 text-xl animate-scale-bounce pointer-events-none select-none">
          💗
        </span>
      )}
    </div>
  );
};

const GiftPhotosScene: React.FC<{ onBack: () => void }> = ({ onBack }) => (
  <div
    className="animate-fade-in"
    style={{
      position: "fixed",
      inset: 0,
      background: "linear-gradient(160deg, hsl(340,100%,96%) 0%, hsl(300,50%,92%) 50%, hsl(340,100%,95%) 100%)",
      overflowY: "auto",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
    }}
  >
    <FloatingHearts count={8} />
    <div
      className="z-10 flex flex-col items-center w-full"
      style={{ padding: "28px 20px 32px", minHeight: "100%" }}
    >
      {/* Title */}
      <h2
        className="font-fredoka animate-fade-in-up"
        style={{ color: "hsl(var(--pink-hot))", fontSize: "clamp(1.5rem,4vw,2.2rem)", marginBottom: "2px" }}
      >
        Our Memories 📸
      </h2>
      <p
        className="font-handwritten animate-fade-in-up"
        style={{ color: "hsl(330,35%,40%)", fontSize: "clamp(0.85rem,2.5vw,1.05rem)", marginBottom: "28px", animationDelay: "0.1s" }}
      >
        Every moment with you is my favorite ✨
      </p>

      {/* Two rows of 5 — horizontally centered, fixed card widths */}
      <div style={{ display: "flex", flexDirection: "column", gap: "clamp(20px, 4vh, 40px)", alignItems: "center", width: "100%" }}>
        {[REAL_PHOTOS.slice(0, 5), REAL_PHOTOS.slice(5, 10)].map((row, ri) => (
          <div
            key={ri}
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "clamp(12px, 2.5vw, 28px)",
              width: "100%",
            }}
          >
            {row.map((p, i) => (
              <PolaroidCard
                key={ri * 5 + i}
                src={p.src}
                caption={p.caption}
                rotate={p.rotate}
                delay={(ri * 5 + i) * 0.07}
              />
            ))}
          </div>
        ))}
      </div>

      {/* Back button */}
      <button
        onClick={onBack}
        className="btn-cute animate-fade-in-up"
        style={{
          background: "hsl(var(--pink-hot))",
          color: "#fff",
          minWidth: "120px",
          marginTop: "36px",
          animationDelay: "0.6s",
        }}
      >
        BACK
      </button>
    </div>
  </div>
);

// ════════════════════════════════════════════════════════════
// 🎀 GIFT 4 — Cute Surprise: self-hug image + message
// ════════════════════════════════════════════════════════════
const GiftHugScene: React.FC<{ onBack: () => void }> = ({ onBack }) => (
  <SceneWrapper>
    <FloatingHearts count={14} />
    <div className="z-10 flex flex-col items-center text-center px-6 w-full max-w-sm animate-fade-in-up">
      <img
        src={selfHug}
        alt="kawaii self hug"
        className="w-44 sm:w-52 mb-6 animate-wiggle drop-shadow-lg"
      />
      <p
        className="font-handwritten text-xl sm:text-2xl leading-relaxed mb-6"
        style={{ color: "hsl(var(--pink-hot))" }}
      >
        "You make my world softer,<br />
        happier and brighter." 🌸
      </p>
      <button
        onClick={onBack}
        className="btn-cute"
        style={{ background: "hsl(var(--pink-hot))", color: "#fff", minWidth: "120px" }}
      >
        BACK
      </button>
    </div>
  </SceneWrapper>
);

// ════════════════════════════════════════════════════════════
// 7️⃣  REVEAL — pure black, gold "ITS YOU", dark red NEXT
// ════════════════════════════════════════════════════════════
const RevealScene: React.FC<{ onNext: () => void }> = ({ onNext }) => (
  <SceneWrapper dark>
    <FloatingHearts count={6} dark />
    <div className="z-10 w-full flex flex-col items-center justify-center relative" style={{ minHeight: "100vh" }}>
      <h1
        className="font-poppins font-bold animate-pulse-glow animate-scale-bounce"
        style={{
          color: "hsl(var(--gold))",
          fontSize: "clamp(4rem, 18vw, 8rem)",
          letterSpacing: "0.06em",
        }}
      >
        ITS YOU
      </h1>

      {/* NEXT bottom right */}
      <button
        onClick={onNext}
        className="btn-cute absolute"
        style={{
          background: "hsl(10,60%,30%)",
          color: "#fff",
          bottom: "5vh",
          right: "6vw",
          minWidth: "120px",
          fontSize: "1.2rem",
        }}
      >
        NEXT
      </button>
    </div>
  </SceneWrapper>
);

// ════════════════════════════════════════════════════════════
// 8️⃣  WOMEN'S DAY — white/pink, big text, girl silhouette
// ════════════════════════════════════════════════════════════
const WomensDayScene: React.FC<{ onNext: () => void }> = ({ onNext }) => (
  <SceneWrapper>
    <FloatingHearts count={14} />
    <div className="z-10 w-full flex items-center justify-between px-6 sm:px-10 max-w-2xl relative" style={{ minHeight: "100vh" }}>
      {/* Left text block */}
      <div className="flex-1 flex flex-col gap-2 animate-fade-in-up">
        {/* Sparkle decorations */}
        <div className="flex items-center gap-2 mb-1">
          <span style={{ color: "hsl(var(--pink-hot))", fontSize: "1.8rem" }}>✦</span>
        </div>

        <div
          className="font-fredoka leading-none"
          style={{ color: "hsl(var(--pink-hot))", fontSize: "clamp(3rem, 12vw, 5.5rem)", lineHeight: 1 }}
        >
          Happy
        </div>
        <div
          className="font-fredoka leading-none"
          style={{ color: "hsl(5,80%,55%)", fontSize: "clamp(2.5rem, 10vw, 5rem)", lineHeight: 1 }}
        >
          Women's
        </div>
        <div
          className="font-fredoka leading-none flex items-center gap-2"
          style={{ color: "hsl(var(--pink-hot))", fontSize: "clamp(3rem, 12vw, 5.5rem)", lineHeight: 1 }}
        >
          <span>✽</span> Day <span>✽</span>
        </div>

        {/* NEXT button */}
        <button
          onClick={onNext}
          className="btn-cute mt-6 self-start animate-fade-in-up"
          style={{
            background: "hsl(10,60%,30%)",
            color: "#fff",
            minWidth: "120px",
            fontSize: "1.1rem",
            animationDelay: "0.4s",
          }}
        >
          NEXT
        </button>
      </div>

      {/* Right: girl with crown silhouette */}
      <div className="flex-shrink-0 animate-scale-bounce" style={{ animationDelay: "0.2s" }}>
        <img
          src={girlCrown}
          alt="girl with crown"
          className="drop-shadow-xl"
          style={{ width: "clamp(220px, 45vw, 420px)" }}
        />
      </div>
    </div>
  </SceneWrapper>
);

// ════════════════════════════════════════════════════════════
// 9️⃣  WOMEN'S DAY — message page (was "One more thing")
// ════════════════════════════════════════════════════════════
const WomensDayMessageScene: React.FC<{ onNext: () => void }> = ({ onNext }) => (
  <SceneWrapper bg="linear-gradient(160deg, hsl(340,100%,94%) 0%, hsl(300,50%,91%) 50%, hsl(340,100%,96%) 100%)">
    <FloatingHearts count={16} />
    <div className="z-10 flex flex-col items-center text-center px-6 w-full max-w-sm animate-fade-in-up">
      <img src={girlCrown} alt="girl" className="w-32 mb-4 animate-scale-bounce drop-shadow-lg" />
      <h1
        className="font-fredoka text-3xl sm:text-4xl mb-4"
        style={{ color: "hsl(var(--pink-hot))" }}
      >
        Happy Women's Day 🌸
      </h1>
      <div
        className="font-handwritten text-xl leading-loose mb-6"
        style={{ color: "hsl(330,40%,25%)" }}
      >
        <p>You are strong.</p>
        <p>You are beautiful.</p>
        <p>You are amazing.</p>
        <p className="mt-2 font-poppins text-base" style={{ color: "hsl(330,30%,40%)" }}>
          And I'm lucky to have you. 💗
        </p>
      </div>
      <button
        onClick={onNext}
        className="btn-cute"
        style={{ background: "hsl(var(--pink-hot))", color: "#fff", fontSize: "1.1rem" }}
      >
        One more thing ❤️
      </button>
    </div>
  </SceneWrapper>
);

// ════════════════════════════════════════════════════════════
// 🔟  FINAL — confetti, couple, "I love you", Restart
// ════════════════════════════════════════════════════════════
const FinalScene: React.FC<{ onRestart: () => void }> = ({ onRestart }) => {
  const [kiss, setKiss] = useState(false);
  const handleRestart = () => {
    setKiss(true);
    setTimeout(() => { setKiss(false); onRestart(); }, 1000);
  };

  return (
    <SceneWrapper bg="linear-gradient(135deg, hsl(340,100%,93%) 0%, hsl(300,50%,90%) 50%, hsl(340,100%,96%) 100%)">
      <Confetti />
      <FloatingHearts count={20} />
      <div className="kawaii-card z-10 animate-scale-bounce text-center">
        <img src={coupleFinal} alt="couple" className="w-48 mx-auto mb-3 drop-shadow-md" />
        <h2
          className="font-fredoka text-3xl sm:text-4xl mb-3 leading-snug"
          style={{ color: "hsl(var(--pink-hot))" }}
        >
          Thank you for being you.
        </h2>
        <p
          className="font-handwritten text-2xl mb-5"
          style={{ color: "hsl(var(--pink-hot))" }}
        >
          I love you. 🥰
        </p>
        <div
          className={`text-5xl mb-5 transition-all duration-300 ${kiss ? "scale-150" : "scale-100"}`}
          style={{ animation: kiss ? "none" : "wiggle 1.5s ease-in-out infinite" }}
        >
          😘
        </div>
        <button
          className="btn-cute"
          onClick={handleRestart}
          style={{ background: "hsl(var(--pink-hot))", color: "#fff", fontSize: "1.1rem" }}
        >
          ↺ Restart
        </button>
      </div>
    </SceneWrapper>
  );
};

// ════════════════════════════════════════════════════════════
// Main router
// ════════════════════════════════════════════════════════════
const Index: React.FC = () => {
  const [scene, setScene] = useState<Scene>("landing");
  const [openedGifts, setOpenedGifts] = useState<Set<Scene>>(new Set());

  const go = useCallback((s: Scene) => setScene(s), []);

  const markGiftOpened = useCallback((s: Scene) => {
    setOpenedGifts((prev) => new Set([...prev, s]));
  }, []);

  return (
    <>
      <CursorTrail />

      {scene === "landing"      && <LandingScene      onNext={() => go("question")} />}
      {scene === "question"     && <QuestionScene      onYes={() => go("yes-reaction")} onNo={() => go("no-reaction")} />}
      {scene === "no-reaction"  && <NoScene            onBack={() => go("question")} />}
      {scene === "yes-reaction" && <YesScene           onNext={() => go("mirror")} />}
      {scene === "mirror"       && <MirrorScene        onNext={() => go("gifts")} />}

      {scene === "gifts" && (
        <GiftsScene
          onSelect={(s) => go(s)}
          onContinue={() => go("reveal")}
          opened={openedGifts}
          onOpened={markGiftOpened}
        />
      )}

      {scene === "gift-bouquet" && <GiftBouquetScene onBack={() => go("gifts")} />}
      {scene === "gift-letter"  && <GiftLetterScene  onBack={() => go("gifts")} />}
      {scene === "gift-photos"  && <GiftPhotosScene  onBack={() => go("gifts")} />}
      {scene === "gift-hug"     && <GiftHugScene     onBack={() => go("gifts")} />}

      {scene === "reveal"          && <RevealScene           onNext={() => go("womens-day")} />}
      {scene === "womens-day"      && <WomensDayScene        onNext={() => go("womens-day-msg")} />}
      {scene === "womens-day-msg"  && <WomensDayMessageScene onNext={() => go("final")} />}
      {scene === "final"           && <FinalScene            onRestart={() => go("landing")} />}
    </>
  );
};

export default Index;
