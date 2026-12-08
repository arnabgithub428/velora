"use client";

import type { CSSProperties } from "react";
import { motion } from "framer-motion";

type Kind = "circle" | "ring" | "pill" | "square" | "dots";

type Shape = {
  kind: Kind;
  size: number; // max px (choto screen e auto chhoto hoy)
  color: string;
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
  rotate?: number;
  duration: number;
  delay?: number;
};

const sets = {
  light: [
    { kind: "circle", size: 320, color: "#f7ecd2", top: "-60px", right: "-80px", duration: 14 },
    { kind: "ring", size: 180, color: "rgba(194,87,12,0.25)", top: "38%", left: "-50px", duration: 11 },
    { kind: "pill", size: 240, color: "#dde3d2", bottom: "6%", right: "8%", rotate: -18, duration: 9, delay: 1 },
    { kind: "dots", size: 120, color: "rgba(194,87,12,0.35)", bottom: "18%", left: "4%", duration: 13 },
  ],
  warm: [
    { kind: "circle", size: 260, color: "#ecd9c4", top: "6%", left: "-70px", duration: 12 },
    { kind: "ring", size: 220, color: "rgba(160,120,60,0.3)", bottom: "-60px", right: "10%", duration: 10 },
    { kind: "square", size: 120, color: "rgba(194,87,12,0.18)", top: "14%", right: "6%", rotate: 15, duration: 15 },
    { kind: "dots", size: 110, color: "rgba(160,120,60,0.4)", bottom: "10%", left: "30%", duration: 12 },
  ],
  soft: [
    { kind: "circle", size: 360, color: "#f7ecd2", top: "20%", right: "-120px", duration: 15 },
    { kind: "ring", size: 150, color: "rgba(194,87,12,0.22)", top: "8%", left: "6%", duration: 9 },
    { kind: "pill", size: 220, color: "#ecd9c4", bottom: "8%", left: "-40px", rotate: 20, duration: 11 },
    { kind: "dots", size: 100, color: "rgba(194,87,12,0.3)", bottom: "10%", right: "10%", duration: 14 },
  ],
  dark: [
    { kind: "circle", size: 300, color: "rgba(194,87,12,0.35)", top: "-90px", left: "-60px", duration: 13 },
    { kind: "ring", size: 260, color: "rgba(247,236,210,0.25)", top: "20%", left: "34%", duration: 12 },
    { kind: "square", size: 140, color: "rgba(247,236,210,0.12)", bottom: "10%", left: "6%", rotate: 20, duration: 14 },
    { kind: "dots", size: 120, color: "rgba(247,236,210,0.3)", top: "12%", right: "30%", duration: 16 },
    { kind: "pill", size: 260, color: "rgba(221,227,210,0.2)", bottom: "-20px", right: "40%", rotate: -12, duration: 10 },
  ],
} satisfies Record<string, Shape[]>;

export type ShapeVariant = keyof typeof sets;

function shapeStyle(s: Shape): CSSProperties {
  const base: CSSProperties = {
    width: `clamp(${Math.round(s.size * 0.45)}px, ${(s.size / 14).toFixed(1)}vw, ${s.size}px)`,
    top: s.top,
    bottom: s.bottom,
    left: s.left,
    right: s.right,
  };

  switch (s.kind) {
    case "circle":
      return { ...base, aspectRatio: "1 / 1", borderRadius: "9999px", backgroundColor: s.color };
    case "ring":
      return { ...base, aspectRatio: "1 / 1", borderRadius: "9999px", border: `2px solid ${s.color}` };
    case "pill":
      return { ...base, aspectRatio: "2.6 / 1", borderRadius: "9999px", backgroundColor: s.color };
    case "square":
      return { ...base, aspectRatio: "1 / 1", borderRadius: "28%", backgroundColor: s.color };
    case "dots":
      return {
        ...base,
        aspectRatio: "1 / 1",
        backgroundImage: `radial-gradient(circle, ${s.color} 1.6px, transparent 1.8px)`,
        backgroundSize: "18px 18px",
      };
  }
}

export default function FloatingShapes({
  variant = "light",
}: {
  variant?: ShapeVariant;
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {(sets[variant] as Shape[]).map((s, i) => {
        const r = s.rotate ?? 0;
        return (
          <motion.span
            key={i}
            className="absolute block"
            style={shapeStyle(s)}
            initial={{ rotate: r }}
            animate={{
              y: [0, -26, 0],
              x: [0, 14, 0],
              rotate: [r, r + 12, r],
              scale: s.kind === "ring" ? [1, 1.07, 1] : 1,
            }}
            transition={{
              duration: s.duration,
              delay: s.delay ?? 0,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        );
      })}
    </div>
  );
}