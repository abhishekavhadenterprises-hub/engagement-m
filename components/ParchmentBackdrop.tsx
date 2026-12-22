"use client";

import React, { useId } from "react";

interface ParchmentBackdropProps {
  variant?: "opening" | "section";
  className?: string;
}

/**
 * Warm handmade cotton-rag parchment background with soft watercolor clouds,
 * fine paper-fiber grain, and gentle edge vignette.
 */
export function ParchmentBackdrop({
  variant = "opening",
  className = "",
}: ParchmentBackdropProps) {
  const isOpening = variant === "opening";
  const filterId = useId();

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={{
        backgroundColor: isOpening ? "#FAF0DA" : "#F8F3EA",
        backgroundImage: isOpening
          ? `
            radial-gradient(ellipse 85% 65% at 50% 44%, rgba(254, 249, 236, 0.92) 0%, rgba(250, 238, 214, 0.45) 55%, rgba(238, 217, 178, 0.72) 100%),
            radial-gradient(circle at 18% 18%, rgba(242, 222, 184, 0.55) 0%, transparent 48%),
            radial-gradient(circle at 84% 26%, rgba(245, 226, 190, 0.5) 0%, transparent 44%),
            radial-gradient(circle at 22% 78%, rgba(240, 218, 179, 0.58) 0%, transparent 50%),
            radial-gradient(circle at 82% 84%, rgba(238, 214, 174, 0.62) 0%, transparent 52%)
          `
          : `
            radial-gradient(ellipse 90% 70% at 50% 40%, rgba(252, 248, 240, 0.85) 0%, rgba(244, 235, 220, 0.6) 100%)
          `,
      }}
    >
      {/* Subtle cotton paper grain via SVG turbulence */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.14] mix-blend-multiply"
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id={filterId}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.72"
            numOctaves="4"
            stitchTiles="stitch"
          />
          <feColorMatrix
            type="matrix"
            values="1 0 0 0 0.88  0 1 0 0 0.78  0 0 1 0 0.62  0 0 0 0.35 0"
          />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${filterId})`} />
      </svg>

      {/* Soft perimeter warm vignette */}
      <div
        className="absolute inset-0"
        style={{
          boxShadow: "inset 0 0 70px rgba(176, 140, 82, 0.14)",
        }}
      />
    </div>
  );
}
