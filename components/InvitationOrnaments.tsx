"use client";

import React from "react";
import Image from "next/image";

/**
 * Shared warm ivory damask parchment backdrop inspired by Moments in Time.
 * Keeps every section grounded on the exact same cotton-ivory & antique-gold
 * lotus damask stationery sheet so scrolling feels like one unified invitation.
 */
export function DamaskParchmentBg({
  position = "center",
  opacity = 0.95,
  withTopFade = false,
  withBottomFade = false,
}: {
  position?: "top" | "center" | "bottom";
  opacity?: number;
  withTopFade?: boolean;
  withBottomFade?: boolean;
}) {
  const objectPos =
    position === "top"
      ? "object-top"
      : position === "bottom"
        ? "object-bottom"
        : "object-center";

  return (
    <>
      <Image
        src="/images/moments-bg.jpg"
        alt=""
        aria-hidden="true"
        fill
        unoptimized
        sizes="(max-width: 1024px) 100vw, 480px"
        className={`pointer-events-none z-0 select-none object-cover ${objectPos}`}
        style={{ opacity }}
      />
      {withTopFade && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-20"
          style={{
            background:
              "linear-gradient(to bottom, #F8F3EA 0%, rgba(248,243,234,0) 100%)",
          }}
        />
      )}
      {withBottomFade && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-20"
          style={{
            background:
              "linear-gradient(to top, #F8F3EA 0%, rgba(248,243,234,0) 100%)",
          }}
        />
      )}
    </>
  );
}

/**
 * Shared 3-shape downward golden lotus divider matching Moments in Time.
 */
export function LotusDivider({ width = 120 }: { width?: number }) {
  return (
    <div
      aria-hidden="true"
      className="mx-auto my-[6px] flex items-center justify-center gap-[8px]"
      style={{ width }}
    >
      <span className="h-[0.8px] flex-1 bg-[#C5A059] opacity-65" />
      <svg
        viewBox="0 0 32 16"
        width="26"
        height="13"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <path
          d="M16 15 C16 15 9 8 7 3 C10 5 13 6 16 6 C19 6 22 5 25 3 C23 8 16 15 16 15Z"
          fill="#C5A059"
          opacity="0.9"
        />
        <path
          d="M16 15 C16 15 12 10 11 5 C13 7 15 8 16 8 C17 8 19 7 21 5 C20 10 16 15 16 15Z"
          fill="#C5A059"
          opacity="0.65"
        />
        <circle cx="16" cy="4.5" r="1.3" fill="#C5A059" />
      </svg>
      <span className="h-[0.8px] flex-1 bg-[#C5A059] opacity-65" />
    </div>
  );
}

/**
 * Delicate gold diamond rule matching Moments in Time & Auspicious Invitation.
 */
export function DiamondDivider({ width = 148 }: { width?: number }) {
  return (
    <div
      aria-hidden="true"
      className="mx-auto my-[6px] flex items-center justify-center gap-[6px]"
      style={{ width }}
    >
      <span className="h-[0.75px] flex-1 bg-[#C5A059] opacity-55" />
      <span className="text-[8px] leading-none text-[#C5A059] opacity-85">
        ◆
      </span>
      <span className="h-[0.75px] flex-1 bg-[#C5A059] opacity-55" />
    </div>
  );
}

/**
 * Antique-gold washi tape strip matching the Moments in Time Polaroid frame.
 */
export function GoldTape({
  width = 68,
  height = 20,
  rotate = 0,
  style,
}: {
  width?: number;
  height?: number;
  rotate?: number;
  style?: React.CSSProperties;
}) {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        width,
        height,
        background:
          "linear-gradient(135deg, rgba(212, 175, 55, 0.94) 0%, rgba(197, 160, 89, 0.86) 50%, rgba(225, 195, 125, 0.94) 100%)",
        border: "1px dashed rgba(115, 25, 36, 0.24)",
        transform: `rotate(${rotate}deg)`,
        boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
        zIndex: 10,
        pointerEvents: "none",
        borderRadius: 2,
        ...style,
      }}
    />
  );
}

/**
 * Shared ivory parchment text-shadow style for crisp readability over florals.
 */
export const parchmentTextShadow = {
  textShadow: "0 1px 10px rgba(248,243,234,0.95)",
} as const;

/**
 * Shared luxury card surface classes/styles matching the Moments in Time frame.
 */
export const ivoryCardStyle: React.CSSProperties = {
  background: "#FAF6EF",
  border: "1.5px solid rgba(197, 160, 89, 0.55)",
  borderRadius: 18,
  boxShadow:
    "0 24px 56px rgba(115, 25, 36, 0.14), 0 10px 22px rgba(0,0,0,0.07), inset 0 1px 0 rgba(255,255,255,0.75)",
};
