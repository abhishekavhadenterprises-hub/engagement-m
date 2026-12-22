"use client";

import React, { useId, useMemo } from "react";
import { motion } from "framer-motion";

interface RosePetalsProps {
  count?: number;
}

function seededRand(index: number, seed: number): number {
  // Pure 32-bit integer hash (bit-identical across Node SSR and browser engines, unlike Math.sin)
  let h =
    (Math.imul(index + 1, 0x9e3779b1) ^ Math.imul(seed + 1, 0x85ebca6b)) >>>
    0;
  h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d) >>> 0;
  h = Math.imul(h ^ (h >>> 12), 0x297a2d39) >>> 0;
  h = (h ^ (h >>> 15)) >>> 0;
  return h / 4294967296;
}

function round4(value: number): number {
  return Math.round(value * 10000) / 10000;
}

function WatercolorRosePetal({ variant }: { variant: 0 | 1 | 2 }) {
  const id = useId();
  const gradId = `wpetal-${variant}-${id}`;

  const paths = [
    "M12,2 C18,3 22,9 20,16 C18,21 12,23 7,20 C2,17 2,9 6,4 C8,2 10,2 12,2 Z",
    "M10,1 C17,2 21,8 19,15 C16,20 10,22 5,19 C1,16 3,8 7,3 C8,2 9,1 10,1 Z",
    "M13,2 C19,5 21,12 18,18 C15,22 8,22 5,17 C2,12 4,5 9,2 C11,1 12,2 13,2 Z",
  ];

  return (
    <svg viewBox="0 0 24 24" className="h-auto w-full" aria-hidden="true">
      <defs>
        <radialGradient id={gradId} cx="36%" cy="30%" r="74%">
          <stop offset="0%" stopColor="#E46B5E" />
          <stop offset="45%" stopColor="#A61D2E" />
          <stop offset="85%" stopColor="#731924" />
          <stop offset="100%" stopColor="#560F18" />
        </radialGradient>
      </defs>
      <path d={paths[variant]} fill={`url(#${gradId})`} />
      <path
        d="M8,6 C11,4 14,5 16,8"
        fill="none"
        stroke="rgba(255, 224, 198, 0.34)"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * 20 deterministic falling watercolor rose petals using the exact live
 * hero timing, sway drift, rotation, opacity, scale, and drop-shadow physics.
 */
export function RosePetals({ count = 20 }: RosePetalsProps) {
  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, t) => {
        const isLeft = t % 2 === 0;
        const leftPct = round4(
          isLeft ? seededRand(t, 0) * 18 : 82 + seededRand(t, 0) * 14
        );
        const duration = round4(9 + seededRand(t, 1) * 14);
        const delay = round4(seededRand(t, 2) * 10);
        const size = round4(10 + seededRand(t, 3) * 13);
        const drift = round4(10 + seededRand(t, 4) * 40);
        const dir = isLeft ? 1 : -1;
        const initRot = round4(seededRand(t, 7) * 360);
        const rotDir = seededRand(t, 9) > 0.5 ? 360 : -360;
        const rotAmount = round4((1.2 + seededRand(t, 8)) * rotDir);
        const opacity = round4(0.55 + seededRand(t, 10) * 0.4);
        const scale = round4(0.7 + seededRand(t, 11) * 0.4);
        const variant = (t % 3) as 0 | 1 | 2;

        return {
          id: t,
          leftPct,
          duration,
          delay,
          size,
          drift,
          dir,
          initRot,
          rotAmount,
          opacity,
          scale,
          variant,
        };
      }),
    [count]
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
      style={{ height: "100svh", width: "100%" }}
    >
      {petals.map((p) => (
        <motion.div
          key={p.id}
          initial={{
            y: "0vh",
            x: 0,
            rotate: p.initRot,
            opacity: p.opacity,
            scale: p.scale,
          }}
          animate={{
            y: ["0vh", "115vh"],
            x: [
              0,
              p.dir * p.drift,
              p.dir * p.drift * 0.7,
              p.dir * p.drift * 0.4,
            ],
            rotate: [p.initRot, p.initRot + p.rotAmount],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute"
          style={{
            top: "-8%",
            left: `${p.leftPct}%`,
            width: `${p.size}px`,
            filter: "drop-shadow(0px 2px 4px rgba(115, 25, 36, 0.18))",
          }}
        >
          <WatercolorRosePetal variant={p.variant} />
        </motion.div>
      ))}
    </div>
  );
}
