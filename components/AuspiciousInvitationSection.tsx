"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

/**
 * Shared 3-shape downward golden lotus divider extracted from Southern Serenade (Component E).
 */
function LotusDivider({ width = 140 }: { width?: number }) {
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
 * Exact bottom golden diamond divider extracted from Southern Serenade (Component D).
 */
function DiamondDivider({ width = 180 }: { width?: number }) {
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

const stackVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.35,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 2.2,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

// Deterministic falling blush petals emerging from beneath the rose arch crown
const ARCH_PETALS = [
  { left: "34%", delay: 0.0, duration: 6.4, drift: 18, size: 10, rot: 25, color: "#EBA7B0" },
  { left: "44%", delay: 1.5, duration: 7.2, drift: -16, size: 8, rot: -40, color: "#F6CBC2" },
  { left: "56%", delay: 0.8, duration: 6.8, drift: 14, size: 11, rot: 55, color: "#E58B97" },
  { left: "65%", delay: 2.6, duration: 7.6, drift: -20, size: 9, rot: -20, color: "#F9D6CE" },
  { left: "40%", delay: 3.4, duration: 6.6, drift: 22, size: 9, rot: 35, color: "#F2B6B0" },
  { left: "52%", delay: 4.5, duration: 7.0, drift: -14, size: 10, rot: -50, color: "#EBA7B0" },
  { left: "60%", delay: 5.2, duration: 6.5, drift: 12, size: 8, rot: 18, color: "#DF7A89" },
];

// Deterministic warm gold sparkles twinkling around the rose garland
const ARCH_SPARKLES = [
  { left: "16%", top: "24%", delay: 0.2, duration: 2.8, size: 10 },
  { left: "33%", top: "10%", delay: 1.1, duration: 3.2, size: 9 },
  { left: "51%", top: "5%", delay: 0.6, duration: 2.9, size: 11 },
  { left: "70%", top: "11%", delay: 1.7, duration: 3.4, size: 9 },
  { left: "84%", top: "25%", delay: 0.9, duration: 3.0, size: 10 },
  { left: "26%", top: "42%", delay: 2.0, duration: 3.1, size: 8 },
  { left: "74%", top: "43%", delay: 1.4, duration: 2.7, size: 8 },
];

/**
 * Phase 4: "AUSPICIOUS INVITATION" / "Dear Friends & Family" (#welcome)
 * The rose & silk-draped archway stays completely STATIC and spans the full
 * section from top to bottom, framing the entire invitation message and the
 * ceremonial brass kalash inside the open draped doorway.
 */
export function AuspiciousInvitationSection() {
  return (
    <section
      id="welcome"
      aria-label="Welcome and Invitation"
      className="relative box-border flex min-h-[780px] w-full flex-col items-center justify-end overflow-hidden bg-[#F8F3EA]"
      style={{
        paddingTop: 290,
        paddingBottom: 16,
        paddingLeft: 16,
        paddingRight: 16,
      }}
    >
      {/* Subtle warm ivory parchment wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 92% 72% at 50% 42%, rgba(252,248,240,0.98) 0%, rgba(245,235,216,0.92) 65%, rgba(235,219,190,0.8) 100%)",
        }}
      />

      {/* Warm sunlit backlit sanctuary glow softly pulsing inside the doorway */}
      <motion.div
        aria-hidden="true"
        animate={{
          opacity: [0.35, 0.65, 0.35],
          scale: [0.96, 1.05, 0.96],
        }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-1/2 top-[60%] z-[1] h-[54%] w-[64%] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(255, 244, 218, 0.85) 0%, rgba(244, 203, 166, 0.32) 48%, transparent 76%)",
        }}
      />

      {/* FULL-SECTION STATIC floral rose & silk curtain arch (no motion/sway) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] select-none"
      >
        <Image
          src="/images/welcome-floral-arch.png"
          alt="Blush and crimson rose floral arch with draped ivory silk curtains"
          fill
          unoptimized
          sizes="(max-width: 1024px) 125vw, 620px"
          className="object-cover object-top drop-shadow-[0_12px_24px_rgba(115,25,36,0.12)]"
        />
      </div>

      {/* Delicate falling blush rose petals drifting softly inside the doorway */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[20%] bottom-[3%] top-[18%] z-[3] overflow-hidden"
      >
        {ARCH_PETALS.map((p, i) => (
          <motion.span
            key={`arch-petal-${i}`}
            initial={{ top: "-6%", x: 0, opacity: 0, rotate: p.rot }}
            animate={{
              top: ["-6%", "96%"],
              x: [0, p.drift, -p.drift * 0.5, p.drift * 0.6],
              opacity: [0, 0.85, 0.78, 0],
              rotate: [p.rot, p.rot + 130, p.rot + 240],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{
              position: "absolute",
              left: p.left,
              width: p.size,
              height: p.size * 1.32,
              borderRadius: "65% 35% 65% 35% / 55% 45% 55% 45%",
              background: `radial-gradient(circle at 35% 30%, #FFF4F0 0%, ${p.color} 72%)`,
              boxShadow: "0 2px 6px rgba(115, 25, 36, 0.12)",
            }}
          />
        ))}
      </div>

      {/* Subtle golden stardust sparkles twinkling around the upper rose crown */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[4] h-[52%]"
      >
        {ARCH_SPARKLES.map((sp, i) => (
          <motion.span
            key={`arch-sp-${i}`}
            style={{
              position: "absolute",
              left: sp.left,
              top: sp.top,
              fontSize: sp.size,
              color: "#E0B45A",
              textShadow: "0 0 8px rgba(242, 200, 108, 0.95)",
              lineHeight: 1,
            }}
            animate={{
              opacity: [0.15, 0.92, 0.15],
              scale: [0.65, 1.28, 0.65],
              rotate: [0, 22, 0],
            }}
            transition={{
              duration: sp.duration,
              delay: sp.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            ✦
          </motion.span>
        ))}
      </div>

      {/* Soft ground shadow beneath the curtain pillars and kalash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[0.5%] left-1/2 z-[3] h-[22px] w-[88%] -translate-x-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(115, 25, 36, 0.14) 0%, rgba(139, 104, 52, 0.11) 52%, transparent 78%)",
        }}
      />

      {/* Full invitation typography framed squarely inside the draped archway opening */}
      <motion.div
        variants={stackVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.15 }}
        className="relative z-10 flex w-full max-w-[272px] flex-col items-center text-center"
      >
        {/* 1. Eyebrow */}
        <motion.p
          variants={itemVariants}
          className="mb-[5px] max-w-[200px] font-[family-name:var(--font-cinzel)] text-[10px] font-bold leading-[1.4] tracking-[0.26em] text-[#8B6834] uppercase"
          style={{ textShadow: "0 1px 8px rgba(252,248,240,0.9)" }}
        >
          AUSPICIOUS INVITATION
        </motion.p>

        {/* 2. Heading */}
        <motion.h2
          variants={itemVariants}
          className="mb-[4px] max-w-[228px] font-[family-name:var(--font-cinzel)] text-[1.68rem] font-normal leading-[1.12] tracking-[0.04em] text-[#731924] uppercase"
          style={{ textShadow: "0 1px 10px rgba(252,248,240,0.92)" }}
        >
          Dear Friends &amp; Family
        </motion.h2>

        {/* 3. Top Golden Lotus Divider */}
        <motion.div variants={itemVariants}>
          <LotusDivider width={120} />
        </motion.div>

        {/* 4. Body Paragraph */}
        <motion.p
          variants={itemVariants}
          className="mx-auto my-[10px] max-w-[258px] text-center font-[family-name:var(--font-cormorant)] text-[14.2px] font-semibold leading-[1.52] text-[#352520]"
          style={{ textShadow: "0 1px 8px rgba(252,248,240,0.9)" }}
        >
          With the divine blessings of the Almighty and our ancestors, we
          cordially invite you and your family to celebrate the auspicious union
          of our children. Your presence and heartfelt blessings will make this
          sacred occasion truly memorable.
        </motion.p>

        {/* 5. Bottom Golden Diamond Divider */}
        <motion.div variants={itemVariants}>
          <DiamondDivider width={148} />
        </motion.div>

        {/* 6. Footer Line */}
        <motion.p
          variants={itemVariants}
          className="mt-[8px] max-w-[244px] font-[family-name:var(--font-cinzel)] text-[9.5px] font-bold leading-[1.4] tracking-[0.18em] text-[#8B6834] uppercase"
          style={{ textShadow: "0 1px 8px rgba(252,248,240,0.9)" }}
        >
          JOIN US IN CELEBRATION &amp; BLESSINGS
        </motion.p>
      </motion.div>

      {/* Ceremonial brass kalash grounded neatly at the center base between the drapes */}
      <div className="relative z-10 -mb-[16px] mt-1 flex w-[188px] items-center justify-center">
        <Image
          src="/images/welcome-kalash.png"
          alt="Traditional South Indian brass kalash with flowers, coconut, bananas, and gold-bordered cloth"
          width={360}
          height={360}
          unoptimized
          className="h-auto w-full select-none object-contain drop-shadow-[0_10px_18px_rgba(115,25,36,0.16)]"
        />
      </div>
    </section>
  );
}
