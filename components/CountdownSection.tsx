"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { RosePetals } from "./RosePetals";

/**
 * Shared 3-shape downward golden lotus divider extracted from Southern Serenade.
 */
function LotusDivider({ width = 128 }: { width?: number }) {
  return (
    <div
      aria-hidden="true"
      className="mx-auto my-[8px] flex items-center justify-center gap-[8px]"
      style={{ width }}
    >
      <span className="h-[0.8px] flex-1 bg-[#C5A059] opacity-70" />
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
          opacity="0.95"
        />
        <path
          d="M16 15 C16 15 12 10 11 5 C13 7 15 8 16 8 C17 8 19 7 21 5 C20 10 16 15 16 15Z"
          fill="#C5A059"
          opacity="0.7"
        />
        <circle cx="16" cy="4.5" r="1.3" fill="#C5A059" />
      </svg>
      <span className="h-[0.8px] flex-1 bg-[#C5A059] opacity-70" />
    </div>
  );
}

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
    startY: "28%",
    size: 40,
    duration: 11.5,
    delay: 0,
    pathX: [0, -34, -76, -42, 16, 0],
    pathY: [0, -22, -6, 20, 12, 0],
    rotate: [-12, -24, -6, 14, 4, -12],
    wingSpeed: 0.24,
    tint: ["#F7B7C8", "#E68AA5"],
  },
  {
    id: 2,
    startX: "18%",
    startY: "60%",
    size: 36,
    duration: 13.0,
    delay: 0.8,
    pathX: [0, 32, 68, 40, -10, 0],
    pathY: [0, -18, -32, -8, 14, 0],
    rotate: [14, 22, 6, -12, -4, 14],
    wingSpeed: 0.28,
    tint: ["#FAD0DC", "#E899B2"],
  },
  {
    id: 3,
    startX: "78%",
    startY: "58%",
    size: 28,
    duration: 14.5,
    delay: 1.6,
    pathX: [0, -28, -56, -24, 14, 0],
    pathY: [0, -26, -14, -40, -18, 0],
    rotate: [-16, -28, -8, 10, -4, -16],
    wingSpeed: 0.22,
    tint: ["#F6C0D0", "#D97F9B"],
  },
  {
    id: 4,
    startX: "28%",
    startY: "22%",
    size: 24,
    duration: 12.2,
    delay: 2.3,
    pathX: [0, 22, 48, 28, -8, 0],
    pathY: [0, 16, 4, -16, -6, 0],
    rotate: [10, 20, 4, -14, -2, 10],
    wingSpeed: 0.26,
    tint: ["#FDE0E8", "#E695AE"],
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
        filter: "drop-shadow(0 4px 10px rgba(214, 90, 121, 0.28))",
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
        {/* Left wing hinged strictly at thorax (30, 26) via translate + right-center fill-box origin */}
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
              opacity="0.94"
            />
            <path
              d="M-0.5 3 C-12 5, -20 13, -16 19 C-11 23, -3 15, -0.5 5 Z"
              fill={deep}
              opacity="0.8"
            />
            <path
              d="M-4 -4 C-12 -12, -20 -12, -22 -6"
              stroke="#FFF4F7"
              strokeWidth="0.85"
              opacity="0.68"
            />
          </motion.g>
        </g>

        {/* Right wing hinged strictly at thorax (30, 26) via translate + left-center fill-box origin */}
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
              opacity="0.94"
            />
            <path
              d="M0.5 3 C12 5, 20 13, 16 19 C11 23, 3 15, 0.5 5 Z"
              fill={deep}
              opacity="0.8"
            />
            <path
              d="M4 -4 C12 -12, 20 -12, 22 -6"
              stroke="#FFF4F7"
              strokeWidth="0.85"
              opacity="0.68"
            />
          </motion.g>
        </g>

        {/* Body & antennae rendered on top so wing joints stay cleanly welded */}
        <motion.g
          animate={{ y: [0, -0.8, 0] }}
          transition={{
            duration: cfg.wingSpeed,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <ellipse cx="30" cy="27" rx="1.9" ry="8.5" fill="#9E4F69" />
          <ellipse cx="30" cy="25" rx="0.8" ry="4" fill="#FDE4EC" opacity="0.35" />
          <circle cx="30" cy="18.2" r="1.9" fill="#8C425B" />
          <path
            d="M29.2 17 Q26 11 23 10.5 M30.8 17 Q34 11 37 10.5"
            stroke="#9E4F69"
            strokeWidth="0.85"
            strokeLinecap="round"
          />
          <circle cx="22.8" cy="10.4" r="0.9" fill="#9E4F69" />
          <circle cx="37.2" cy="10.4" r="0.9" fill="#9E4F69" />
        </motion.g>
      </svg>
    </motion.div>
  );
}

const GOLD_SPARKLES = [
  { id: 1, left: "12%", top: "33%", size: 12, delay: 0.1, duration: 2.8 },
  { id: 2, left: "86%", top: "24%", size: 10, delay: 0.9, duration: 3.4 },
  { id: 3, left: "19%", top: "74%", size: 14, delay: 1.5, duration: 3.1 },
  { id: 4, left: "84%", top: "71%", size: 11, delay: 0.5, duration: 2.9 },
  { id: 5, left: "48%", top: "16%", size: 9, delay: 2.1, duration: 3.6 },
  { id: 6, left: "64%", top: "82%", size: 10, delay: 1.2, duration: 3.0 },
  { id: 7, left: "8%", top: "52%", size: 8, delay: 1.9, duration: 2.6 },
  { id: 8, left: "92%", top: "49%", size: 9, delay: 0.4, duration: 3.3 },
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
            textShadow: "0 0 10px rgba(236, 200, 118, 0.95)",
            lineHeight: 1,
          }}
          animate={{
            opacity: [0.15, 1, 0.15],
            scale: [0.65, 1.28, 0.65],
            rotate: [0, 45, 0],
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
      staggerChildren: 0.28,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

interface CountdownSectionProps {
  targetDateTimeISO?: string;
}

/**
 * Phase 8A: Live Animated Countdown Section (#countdown)
 * Uses the user's blush-pink floral cutout with gentle breathing zoom,
 * 4 wing-flapping flying butterflies, twinkling gold sparkles, ambient falling
 * petals, and a real ticking countdown targeting a future wedding date.
 */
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
    { label: "DAYS", value: timeLeft.days },
    { label: "HOURS", value: timeLeft.hours },
    { label: "MINUTES", value: timeLeft.minutes },
    { label: "SECONDS", value: timeLeft.seconds },
  ];

  return (
    <section
      id="countdown"
      aria-label="Engagement Countdown - Southern Serenade"
      className="relative flex aspect-[2/3] w-full flex-col items-center justify-center overflow-hidden bg-[#FDF8F6] px-[20px]"
    >
      {/* Slowly breathing blush-pink floral & gold foliage frame */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        animate={{ scale: [1, 1.04, 1] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      >
        <Image
          src="/images/countdown-floral-bg.jpg"
          alt="Watercolor blush-pink roses, golden foliage, and butterflies background"
          fill
          unoptimized
          sizes="(max-width: 1024px) 100vw, 480px"
          className="block select-none object-cover object-center"
        />
      </motion.div>

      {/* Soft pulsing luminous ivory aura behind countdown */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute z-[8] h-[250px] w-[320px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(255,252,248,0.68) 0%, rgba(255,244,240,0) 70%)",
        }}
        animate={{ opacity: [0.65, 1, 0.65], scale: [0.96, 1.06, 0.96] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Twinkling golden stardust sparkles */}
      <TwinklingSparkles />

      {/* 4 animated butterflies with real wing-flapping flight paths */}
      {FLYING_BUTTERFLIES.map((cfg) => (
        <FlyingButterfly key={cfg.id} cfg={cfg} />
      ))}

      {/* Ambient falling watercolor rose petals */}
      <RosePetals count={12} />

      {/* Centered live ticking countdown inside the open floral center */}
      <motion.div
        variants={stackVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.2 }}
        className="relative z-20 w-full max-w-[350px] text-center"
      >
        <motion.p
          variants={itemVariants}
          className="mb-[6px] font-[family-name:var(--font-cinzel)] text-[11px] font-bold tracking-[0.28em] text-[#8B6834] uppercase"
        >
          AWAITING THE ENGAGEMENT
        </motion.p>

        <motion.h2
          variants={itemVariants}
          className="mb-[6px] font-[family-name:var(--font-cinzel)] text-[1.4rem] font-normal leading-[1.2] tracking-[0.05em] text-[#731924] uppercase"
        >
          Counting Down The Days
        </motion.h2>

        <motion.div variants={itemVariants} className="mb-[18px]">
          <LotusDivider width={128} />
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="mx-auto flex w-full max-w-[330px] items-center justify-center gap-[10px]"
        >
          {units.map((unit, idx) => (
            <React.Fragment key={unit.label}>
              <div className="flex min-w-[48px] flex-col items-center justify-center">
                <motion.span
                  key={`${unit.label}-${unit.value}`}
                  initial={{ y: -4, opacity: 0.65 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                  className="block font-[family-name:var(--font-cinzel)] text-[2rem] font-bold leading-none tracking-[0.03em] text-[#731924]"
                >
                  {String(unit.value).padStart(2, "0")}
                </motion.span>
                <span className="mt-[6px] block font-[family-name:var(--font-cinzel)] text-[10.5px] font-bold leading-[15px] tracking-[0.18em] text-[#8B6834] uppercase">
                  {unit.label}
                </span>
              </div>

              {idx < units.length - 1 && (
                <motion.span
                  aria-hidden="true"
                  animate={{ opacity: [0.35, 0.85, 0.35] }}
                  transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
                  className="mb-[16px] select-none font-[family-name:var(--font-baskerville)] text-[1.15rem] leading-[26px] text-[#C5A059]"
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
