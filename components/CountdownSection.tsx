"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { RosePetals } from "./RosePetals";
import {
  DamaskParchmentBg,
  LotusDivider,
  ivoryCardStyle,
  parchmentTextShadow,
} from "./InvitationOrnaments";

interface ButterflyConfig {
  id: number;
  startX: string;
  startY: string;
  size: number;
  duration: number;
  delay: number;
  pathX: number[];
  pathY: number[];
  rotate: number[];
  wingSpeed: number;
  tint: [string, string];
}

const FLYING_BUTTERFLIES: ButterflyConfig[] = [
  {
    id: 1,
    startX: "58%",
    startY: "26%",
    size: 36,
    duration: 11.5,
    delay: 0,
    pathX: [0, -34, -76, -42, 16, 0],
    pathY: [0, -22, -6, 20, 12, 0],
    rotate: [-12, -24, -6, 14, 4, -12],
    wingSpeed: 0.24,
    tint: ["#F5D0D8", "#D493A2"],
  },
  {
    id: 2,
    startX: "16%",
    startY: "62%",
    size: 32,
    duration: 13.0,
    delay: 0.8,
    pathX: [0, 32, 68, 40, -10, 0],
    pathY: [0, -18, -32, -8, 14, 0],
    rotate: [14, 22, 6, -12, -4, 14],
    wingSpeed: 0.28,
    tint: ["#F2D8C8", "#D1A97E"],
  },
  {
    id: 3,
    startX: "76%",
    startY: "60%",
    size: 26,
    duration: 14.5,
    delay: 1.6,
    pathX: [0, -28, -56, -24, 14, 0],
    pathY: [0, -26, -14, -40, -18, 0],
    rotate: [-16, -28, -8, 10, -4, -16],
    wingSpeed: 0.22,
    tint: ["#F2CDD6", "#C88A9A"],
  },
];

function FlyingButterfly({ cfg }: { cfg: ButterflyConfig }) {
  const [light, deep] = cfg.tint;
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute z-[16]"
      style={{
        left: cfg.startX,
        top: cfg.startY,
        width: cfg.size,
        height: cfg.size,
        filter: "drop-shadow(0 4px 10px rgba(139, 104, 52, 0.2))",
      }}
      animate={{
        x: cfg.pathX,
        y: cfg.pathY,
        rotate: cfg.rotate,
      }}
      transition={{
        duration: cfg.duration,
        delay: cfg.delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <svg
        viewBox="0 0 60 52"
        className="h-full w-full overflow-visible"
        fill="none"
      >
        <g transform="translate(30, 26)">
          <motion.g
            style={{
              transformBox: "fill-box",
              transformOrigin: "100% 45%",
            }}
            animate={{ scaleX: [1, 0.2, 1], rotate: [0, 3, 0] }}
            transition={{
              duration: cfg.wingSpeed,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <path
              d="M0 -1 C-8 -18, -26 -22, -27 -8 C-28 2, -14 6, 0 3 Z"
              fill={light}
              stroke={deep}
              strokeWidth="0.7"
              opacity="0.92"
            />
            <path
              d="M-0.5 3 C-12 5, -20 13, -16 19 C-11 23, -3 15, -0.5 5 Z"
              fill={deep}
              opacity="0.75"
            />
          </motion.g>
        </g>

        <g transform="translate(30, 26)">
          <motion.g
            style={{
              transformBox: "fill-box",
              transformOrigin: "0% 45%",
            }}
            animate={{ scaleX: [1, 0.2, 1], rotate: [0, -3, 0] }}
            transition={{
              duration: cfg.wingSpeed,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <path
              d="M0 -1 C8 -18, 26 -22, 27 -8 C28 2, 14 6, 0 3 Z"
              fill={light}
              stroke={deep}
              strokeWidth="0.7"
              opacity="0.92"
            />
            <path
              d="M0.5 3 C12 5, 20 13, 16 19 C11 23, 3 15, 0.5 5 Z"
              fill={deep}
              opacity="0.75"
            />
          </motion.g>
        </g>

        <g>
          <ellipse cx="30" cy="27" rx="1.7" ry="8" fill="#8B6834" />
          <circle cx="30" cy="18.2" r="1.7" fill="#735327" />
          <path
            d="M29.2 17 Q26 11 23 10.5 M30.8 17 Q34 11 37 10.5"
            stroke="#8B6834"
            strokeWidth="0.8"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </motion.div>
  );
}

const GOLD_SPARKLES = [
  { id: 1, left: "12%", top: "33%", size: 10, delay: 0.1, duration: 2.8 },
  { id: 2, left: "86%", top: "24%", size: 9, delay: 0.9, duration: 3.4 },
  { id: 3, left: "19%", top: "74%", size: 11, delay: 1.5, duration: 3.1 },
  { id: 4, left: "84%", top: "71%", size: 10, delay: 0.5, duration: 2.9 },
  { id: 5, left: "48%", top: "16%", size: 8, delay: 2.1, duration: 3.6 },
  { id: 6, left: "64%", top: "82%", size: 9, delay: 1.2, duration: 3.0 },
];

function TwinklingSparkles() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[12] overflow-hidden"
    >
      {GOLD_SPARKLES.map((s) => (
        <motion.span
          key={s.id}
          style={{
            position: "absolute",
            left: s.left,
            top: s.top,
            fontSize: s.size,
            color: "#DFBA62",
            textShadow: "0 0 8px rgba(235, 196, 114, 0.78)",
            lineHeight: 1,
          }}
          animate={{
            opacity: [0.15, 0.85, 0.15],
            scale: [0.7, 1.2, 0.7],
            rotate: [0, 35, 0],
          }}
          transition={{
            duration: s.duration,
            delay: s.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          ✦
        </motion.span>
      ))}
    </div>
  );
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function computeRemaining(targetIso: string): TimeRemaining {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (Number.isNaN(diff) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

const stackVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.22,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.3,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

interface CountdownSectionProps {
  targetDateTimeISO?: string;
}

/**
 * Phase 8A: Live Animated Countdown Section (#countdown)
 * Unified with the Moments in Time aesthetic: warm ivory damask parchment
 * (#F8F3EA), watercolor blush-lily/hibiscus/orchid corner bouquets blended
 * seamlessly with mix-blend-multiply, gilded ivory countdown frame, Cinzel
 * regular crimson headings, and matching falling crimson rose petals.
 */
const DEVANAGARI_DIGITS = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];

function toDevanagariDigits(value: number): string {
  return String(value)
    .padStart(2, "0")
    .split("")
    .map((ch) => DEVANAGARI_DIGITS[Number(ch)] ?? ch)
    .join("");
}

export function CountdownSection({
  targetDateTimeISO = "2027-01-01T11:00:00+05:30",
}: CountdownSectionProps) {
  const [timeLeft, setTimeLeft] = useState<TimeRemaining>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const update = () => setTimeLeft(computeRemaining(targetDateTimeISO));
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, [targetDateTimeISO]);

  const units = [
    { label: "दिवस", value: timeLeft.days },
    { label: "तास", value: timeLeft.hours },
    { label: "मिनिटे", value: timeLeft.minutes },
    { label: "सेकंद", value: timeLeft.seconds },
  ];

  return (
    <section
      id="countdown"
      aria-label="Engagement Countdown - Southern Serenade"
      className="relative flex aspect-[2/3] w-full flex-col items-center justify-center overflow-hidden bg-[#F8F3EA] px-5"
    >
      {/* Unified warm ivory damask parchment matching Moments in Time */}
      <DamaskParchmentBg
        position="center"
        opacity={0.95}
        withTopFade
        withBottomFade
      />

      {/* Slowly breathing matching watercolor floral corner frame (seamless multiply) */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2]"
        animate={{ scale: [1, 1.03, 1] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      >
        <Image
          src="/images/theme-countdown-frame.jpg"
          alt="Watercolor corner bouquets of blush lilies, pale hibiscus, peach orchids, and sage leaves"
          fill
          unoptimized
          sizes="(max-width: 1024px) 100vw, 480px"
          className="block select-none object-cover object-center mix-blend-multiply"
        />
      </motion.div>

      {/* Twinkling golden stardust sparkles */}
      <TwinklingSparkles />

      {/* Harmonized blush-champagne & gold animated butterflies */}
      {FLYING_BUTTERFLIES.map((cfg) => (
        <FlyingButterfly key={cfg.id} cfg={cfg} />
      ))}

      {/* Ambient falling watercolor rose petals */}
      <RosePetals count={8} />

      {/* Centered live ticking countdown inside the open parchment center */}
      <motion.div
        variants={stackVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.2 }}
        className="relative z-20 flex w-full max-w-[360px] flex-col items-center text-center"
      >
        <motion.p
          variants={itemVariants}
          className="mb-[4px] font-[family-name:var(--font-devanagari-serif)] text-[12px] font-semibold leading-[1.4] text-[#8B6834]"
          style={parchmentTextShadow}
        >
          शुभमुहूर्ताची प्रतीक्षा
        </motion.p>

        <motion.h2
          variants={itemVariants}
          className="mb-[4px] font-[family-name:var(--font-devanagari-display)] font-normal leading-[1.2] text-[#731924]"
          style={{
            fontSize: "clamp(1.55rem, 4.4vw, 1.98rem)",
            ...parchmentTextShadow,
          }}
        >
          साखरपुड्यासाठी उरलेले क्षण
        </motion.h2>

        <motion.div variants={itemVariants} className="mb-3">
          <LotusDivider width={120} />
        </motion.div>

        <motion.p
          variants={itemVariants}
          className="mb-5 max-w-[290px] font-[family-name:var(--font-devanagari-serif)] text-[13.5px] leading-[1.5] text-[#352520]"
          style={parchmentTextShadow}
        >
          या मंगल सोहळ्यास आपली सस्नेह उपस्थिती प्रार्थनीय आहे.
        </motion.p>

        {/* Warm ivory gilded countdown frame echoing the Moments in Time card surface */}
        <motion.div
          variants={itemVariants}
          className="relative flex w-full max-w-[344px] items-center justify-center gap-[8px] px-4 py-5"
          style={{
            ...ivoryCardStyle,
            background: "rgba(250, 246, 239, 0.9)",
          }}
        >
          {/* Delicate inner hairline border */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-[6px] rounded-[12px] border border-[#C5A059]/30"
          />

          {units.map((unit, idx) => (
            <React.Fragment key={unit.label}>
              <div className="relative z-10 flex min-w-[54px] flex-1 flex-col items-center justify-center">
                <motion.span
                  key={`${unit.label}-${unit.value}`}
                  initial={{ y: -3, opacity: 0.7 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                  className="block font-[family-name:var(--font-devanagari-serif)] text-[1.95rem] font-semibold leading-none text-[#731924]"
                >
                  {toDevanagariDigits(unit.value)}
                </motion.span>
                <span className="mt-[6px] block font-[family-name:var(--font-devanagari-serif)] text-[11px] font-semibold leading-[15px] text-[#8B6834]">
                  {unit.label}
                </span>
              </div>

              {idx < units.length - 1 && (
                <motion.span
                  aria-hidden="true"
                  animate={{ opacity: [0.3, 0.8, 0.3] }}
                  transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                  className="relative z-10 mb-[16px] select-none font-[family-name:var(--font-cormorant)] text-[1.25rem] leading-none text-[#C5A059]"
                >
                  :
                </motion.span>
              )}
            </React.Fragment>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
