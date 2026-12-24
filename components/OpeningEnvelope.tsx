"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ParchmentBackdrop } from "./ParchmentBackdrop";

interface OpeningEnvelopeProps {
  isOpen: boolean;
  onOpen: () => void;
}

const SPARKLES = [
  { id: 1, left: "23%", top: "20%", size: 9, delay: 0, duration: 4.2 },
  { id: 2, left: "76%", top: "17%", size: 11, delay: 0.9, duration: 4.8 },
  { id: 3, left: "15%", top: "48%", size: 8, delay: 1.4, duration: 5.0 },
  { id: 4, left: "85%", top: "46%", size: 10, delay: 0.4, duration: 4.5 },
  { id: 5, left: "34%", top: "71%", size: 8, delay: 2.1, duration: 5.2 },
  { id: 6, left: "67%", top: "69%", size: 9, delay: 1.7, duration: 4.6 },
];

export function OpeningEnvelope({ isOpen, onOpen }: OpeningEnvelopeProps) {
  const [isOpening, setIsOpening] = useState(false);

  const handleTriggerOpen = () => {
    if (isOpening || isOpen) return;
    setIsOpening(true);
    window.setTimeout(() => {
      onOpen();
    }, 3250);
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.section
          aria-label="Wedding Invitation Envelope"
          initial={{ opacity: 1 }}
          animate={
            isOpening
              ? { opacity: [1, 1, 1, 0] }
              : { opacity: 1 }
          }
          exit={{ opacity: 0 }}
          transition={
            isOpening
              ? {
                  duration: 3.25,
                  times: [0, 0.78, 0.88, 1],
                  ease: "easeInOut",
                }
              : { duration: 0.45 }
          }
          className="fixed inset-0 z-50 flex justify-center bg-[#EBDCB9]"
        >
          {/* Centered mobile-ratio card shell */}
          <div
            onClick={handleTriggerOpen}
            role="button"
            tabIndex={0}
            aria-label="Tap to open wedding invitation"
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleTriggerOpen();
              }
            }}
            className="relative flex min-h-[100svh] w-full max-w-[min(100%,65svh)] cursor-pointer flex-col items-center overflow-hidden bg-[#F5EAD3] shadow-[0_0_80px_rgba(40,10,15,0.25)] outline-none focus-visible:ring-2 focus-visible:ring-[#731924] min-[1025px]:max-w-[480px]"
          >
            <ParchmentBackdrop variant="opening" />

            {/* Idle closed envelope artwork (instant clean swap when opening starts) */}
            {!isOpening && (
              <div
                className="pointer-events-none absolute inset-x-0 top-1/2 aspect-[9/16] w-full -translate-y-1/2"
                style={{
                  maskImage:
                    "linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)",
                  WebkitMaskImage:
                    "linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)",
                }}
              >
                <Image
                  src="/images/opening-envelope.jpg"
                  alt="Ornate cream and gold damask Indian wedding invitation envelope with crimson scalloped flap and lotus wax seal"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-contain object-center select-none"
                />
              </div>
            )}

            {/* 4-Beat Animated Envelope Open -> Card Slide Out -> 3D Y-Flip -> Zoom */}
            {isOpening && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-1/2 z-20 aspect-[9/16] w-full -translate-y-1/2"
              >
                {/* Open Envelope Assembly (fades softly as card slides free & tilts) */}
                <motion.div
                  className="absolute inset-0"
                  style={{ perspective: "1200px" }}
                  initial={{ opacity: 1, y: 0 }}
                  animate={{ opacity: [1, 1, 0.55, 0], y: [0, 0, 14, 28] }}
                  transition={{
                    duration: 2.05,
                    times: [0, 0.45, 0.78, 1],
                    ease: "easeInOut",
                  }}
                >
                  {/* 1. Open Envelope Inner Pocket Wall (warm tan-gold interior behind card) */}
                  <div
                    className="absolute left-[9.4%] top-[33.4%] h-[33.1%] w-[81.2%] overflow-hidden rounded-[2px]"
                    style={{
                      background:
                        "linear-gradient(180deg, #D5B387 0%, #E7CBA4 38%, #F4E2C6 100%)",
                      boxShadow: "inset 0 8px 18px rgba(85, 50, 16, 0.22)",
                    }}
                  />

                  {/* 2. Top Flap Hinged in 3D (0deg -> 178deg upward, revealing tan-gold liner) */}
                  <motion.div
                    className="absolute left-[9.4%] top-[33.4%] z-10 h-[21%] w-[81.2%]"
                    style={{
                      transformOrigin: "top center",
                      transformStyle: "preserve-3d",
                    }}
                    initial={{ rotateX: 0 }}
                    animate={{ rotateX: 178 }}
                    transition={{
                      duration: 0.78,
                      ease: [0.32, 0.05, 0.22, 1],
                    }}
                  >
                    {/* Front face: closed scalloped flap sliced from opening-envelope.jpg */}
                    <div
                      className="absolute inset-0 overflow-hidden"
                      style={{
                        backfaceVisibility: "hidden",
                        clipPath:
                          "polygon(0% 0%, 100% 0%, 100% 8%, 50% 92%, 0% 8%)",
                      }}
                    >
                      <div className="relative h-[476%] w-[123.15%] -translate-x-[9.4%] -translate-y-[33.4%]">
                        <Image
                          src="/images/opening-envelope.jpg"
                          alt=""
                          fill
                          sizes="480px"
                          className="object-contain object-center select-none"
                        />
                      </div>
                    </div>

                    {/* Back face: open tan-gold triangular paper liner (visible above 90deg) */}
                    <div
                      className="absolute inset-0"
                      style={{
                        backfaceVisibility: "hidden",
                        transform: "rotateY(180deg)",
                        clipPath:
                          "polygon(0% 0%, 100% 0%, 100% 6%, 54% 88%, 50% 91%, 46% 88%, 0% 6%)",
                        background:
                          "linear-gradient(180deg, #E2C396 0%, #D4AE7A 58%, #B98E58 100%)",
                        boxShadow: "inset 0 2px 10px rgba(82, 46, 16, 0.25)",
                      }}
                    >
                      {/* Subtle dark-gold top tip rim */}
                      <div
                        className="absolute inset-x-0 bottom-0 h-[14%]"
                        style={{
                          background:
                            "linear-gradient(180deg, transparent 0%, rgba(105, 62, 18, 0.25) 100%)",
                        }}
                      />
                    </div>
                  </motion.div>

                  {/* 3. Lower Envelope Body + Side Wings + Peeking Wax Seal + Hanging Pearl Tassels */}
                  <div
                    className="pointer-events-none absolute inset-0 z-20"
                    style={{
                      clipPath:
                        "polygon(9.4% 33.4%, 50% 50.6%, 90.6% 33.4%, 90.6% 66.7%, 56% 66.7%, 54.5% 72.5%, 45.5% 72.5%, 44% 66.7%, 9.4% 66.7%)",
                      filter: "drop-shadow(0 12px 18px rgba(72, 40, 14, 0.22))",
                    }}
                  >
                    <Image
                      src="/images/opening-envelope.jpg"
                      alt=""
                      fill
                      sizes="480px"
                      className="object-contain object-center select-none"
                    />
                  </div>
                </motion.div>

                {/* 4. Emerging Sealed Portrait Card: Slides UP out of pocket -> Tilts -36deg -> Straightens -> 3D Y-Flip -> Zoom */}
                {/* Stage A: Pocket-clipped slide-up (0.45s -> 1.15s) */}
                <motion.div
                  className="pointer-events-none absolute inset-0 z-15 flex items-center justify-center"
                  style={{
                    clipPath:
                      "polygon(0% 0%, 100% 0%, 100% 33.4%, 90.6% 33.4%, 50% 50.6%, 9.4% 33.4%, 0% 33.4%)",
                  }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 1, 1, 0] }}
                  transition={{
                    duration: 1.18,
                    times: [0, 0.32, 0.96, 1],
                    ease: "linear",
                  }}
                >
                  <motion.div
                    className="relative aspect-[3/4] w-[54%] overflow-hidden rounded-[4px] shadow-[0_14px_30px_rgba(48,12,18,0.28)]"
                    initial={{ y: 125, scale: 0.8 }}
                    animate={{ y: -28, scale: 0.98 }}
                    transition={{
                      delay: 0.45,
                      duration: 0.7,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Image
                      src="/images/inner-sealed-card.jpg"
                      alt=""
                      fill
                      sizes="320px"
                      className="object-cover select-none"
                    />
                  </motion.div>
                </motion.div>

                {/* Stage B: Free-floating card above open envelope: Tilts diagonally (-34deg) -> Straightens -> 3D Y-Flip -> Full-Bleed Zoom */}
                <motion.div
                  className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center"
                  style={{ perspective: "1200px" }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{
                    delay: 1.14,
                    duration: 0.04,
                    ease: "linear",
                  }}
                >
                  <motion.div
                    className="relative aspect-[3/4] w-[54%]"
                    style={{ transformStyle: "preserve-3d" }}
                    initial={{ y: -28, rotateZ: 0, rotateY: 0, scale: 0.98 }}
                    animate={{
                      y: [-28, -56, -8, 0, 0],
                      rotateZ: [0, -34, 0, 0, 0],
                      rotateY: [0, 0, 88, 180, 180],
                      scale: [0.98, 1.04, 1.06, 1.12, 2.75],
                    }}
                    transition={{
                      delay: 1.15,
                      duration: 2.0,
                      times: [0, 0.25, 0.52, 0.72, 1],
                      ease: [0.35, 0, 0.2, 1],
                    }}
                  >
                    {/* Front Face: Portrait Cream-and-Gold Botanical Card with Center Crimson Lotus Wax Seal */}
                    <div
                      className="absolute inset-0 overflow-hidden rounded-[4px] bg-[#FAF0DA] shadow-[0_22px_50px_rgba(48,12,18,0.3)]"
                      style={{ backfaceVisibility: "hidden" }}
                    >
                      <Image
                        src="/images/inner-sealed-card.jpg"
                        alt="Gold-bordered invitation card with crimson lotus wax seal"
                        fill
                        priority
                        sizes="360px"
                        className="object-cover select-none"
                      />
                    </div>

                    {/* 3D Card Spine Edge (visible at ~90deg midpoint) */}
                    <div
                      className="absolute inset-y-0 right-0 w-[6px] bg-gradient-to-b from-[#DFC186] via-[#FAF0DA] to-[#C8A156]"
                      style={{
                        transform: "rotateY(90deg) translateZ(3px)",
                        backfaceVisibility: "visible",
                      }}
                    />

                    {/* Back Face: Gold-Bordered Warm Parchment Face that zooms into Hero */}
                    <div
                      className="absolute inset-0 flex items-center justify-center rounded-[4px] bg-[#F8F3EA] p-3 shadow-[0_24px_60px_rgba(48,12,18,0.22)]"
                      style={{
                        transform: "rotateY(180deg)",
                        backfaceVisibility: "hidden",
                      }}
                    >
                      <div className="flex h-full w-full items-center justify-center border border-[#C5A059]/75 bg-[#FBF6EC]/85 p-2">
                        <div className="flex h-full w-full items-center justify-center border border-[#C5A059]/40">
                          <span className="text-[12px] text-[#C5A059]/80">
                            ✦
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            )}

            {/* Drifting gold sparkles */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
            >
              {SPARKLES.map((s) => (
                <motion.span
                  key={s.id}
                  initial={{ opacity: 0, y: 8, scale: 0.6 }}
                  animate={
                    !isOpening
                      ? {
                          opacity: [0, 0.85, 0],
                          y: [8, -22, -44],
                          scale: [0.65, 1.05, 0.6],
                        }
                      : { opacity: 0 }
                  }
                  transition={{
                    repeat: Infinity,
                    duration: s.duration,
                    delay: s.delay,
                    ease: "easeInOut",
                  }}
                  className="absolute select-none text-[#ECC876]"
                  style={{
                    left: s.left,
                    top: s.top,
                    fontSize: `${s.size}px`,
                    filter: "drop-shadow(0 0 8px rgba(197, 160, 89, 0.9))",
                  }}
                >
                  ✦
                </motion.span>
              ))}
            </div>

            {/* Top Interactive CTA Pill ("TAP TO OPEN") positioned above envelope */}
            <motion.div
              className="absolute left-1/2 top-[16.5%] z-30 flex -translate-x-1/2 flex-col items-center"
              animate={
                isOpening
                  ? { opacity: 0, y: -18, scale: 0.95 }
                  : { opacity: 1, y: [0, -3.5, 0], scale: [1, 1.012, 1] }
              }
              transition={
                isOpening
                  ? { duration: 0.25, ease: "easeOut" }
                  : {
                      duration: 3.4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }
              }
            >
              <div
                className="relative overflow-hidden rounded-full px-7 py-2.5 md:px-9 md:py-3"
                style={{
                  background:
                    "linear-gradient(90deg, #E8CE8E 0%, #D1AF64 52%, #A68238 100%)",
                  border: "1.5px solid #FFF7E2",
                  boxShadow:
                    "0 8px 22px rgba(139, 104, 52, 0.24), inset 0 1px 1px rgba(255, 255, 255, 0.65)",
                }}
              >
                <span
                  aria-hidden="true"
                  className="cta-gold-sheen pointer-events-none absolute inset-0"
                />
                <span className="relative whitespace-nowrap font-[family-name:var(--font-devanagari-serif)] text-[13px] font-semibold tracking-[0.02em] text-[#3B050D] md:text-[14.5px]">
                  उघडण्यासाठी स्पर्श करा
                </span>
              </div>

              {/* Hairline + maroon diamond sparkle below pill */}
              <div className="mt-3 flex items-center gap-2.5">
                <span className="h-[0.8px] w-5 bg-[#8B6834]/85" />
                <span className="text-[7px] leading-none text-[#731924]">
                  ✦
                </span>
                <span className="h-[0.8px] w-5 bg-[#8B6834]/85" />
              </div>
            </motion.div>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
