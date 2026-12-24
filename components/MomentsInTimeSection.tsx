"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { RosePetals } from "./RosePetals";
import { useCameraParallax } from "./ui/perspective-tunnel-hero";

const COUPLE_PHOTO_SRC = "/images/couple-main.jpg";
const COUPLE_PHOTO_ALT =
  "Shweta and Anuj smiling lovingly at each other outdoors";

interface RadialTunnelCardData {
  angleCos: number;
  angleSin: number;
  radiusX: number;
  radiusY: number;
  rotationZ: number;
  index: number;
}

const TUNNEL_COUNT = 8;

/**
 * 8 evenly spread golden-angle directions so each flying copy exits
 * outward in a distinct direction around the anchored center portrait.
 */
const TUNNEL_CARDS: RadialTunnelCardData[] = Array.from(
  { length: TUNNEL_COUNT },
  (_, i) => {
    const goldenAngle = i * 137.5 * (Math.PI / 180) + 0.35;
    return {
      angleCos: Math.cos(goldenAngle),
      angleSin: Math.sin(goldenAngle),
      radiusX: 250 + (i % 3) * 42,
      radiusY: 310 + (i % 2) * 58,
      rotationZ: (i % 2 === 0 ? 1 : -1) * (5 + (i % 4) * 3.5),
      index: i,
    };
  }
);

/**
 * Shared 3-shape downward golden lotus divider extracted from Southern Serenade.
 */
function LotusDivider({ width = 135 }: { width?: number }) {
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
 * Exact gold washi tape strip from Southern Serenade.
 */
function GoldTape({
  width = 74,
  height = 24,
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
          "linear-gradient(135deg, rgba(212, 175, 55, 0.95) 0%, rgba(197, 160, 89, 0.88) 50%, rgba(225, 195, 125, 0.95) 100%)",
        border: "1px dashed rgba(115, 25, 36, 0.25)",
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
 * Polaroid inner photo frame with subtle gold multiply tint and film grain.
 */
function PolaroidPhotoFrame({ src, alt }: { src: string; alt: string }) {
  return (
    <div
      className="relative w-full overflow-hidden rounded-[12px] bg-[#EDE4D4]"
      style={{
        aspectRatio: "1 / 1",
        boxShadow: "inset 0 0 12px rgba(0,0,0,0.06)",
      }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        unoptimized
        sizes="(max-width: 480px) 68vw, 290px"
        className="block object-cover object-[50%_18%]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[12px]"
        style={{
          background: "rgba(197, 160, 89, 0.12)",
          mixBlendMode: "multiply",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[12px]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' seed='1' /%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.08' /%3E%3C/svg%3E")`,
          backgroundSize: "100px 100px",
          mixBlendMode: "overlay",
        }}
      />
    </div>
  );
}

/**
 * A single flying polaroid copy emerging from behind the stationary center
 * couple card and travelling outward along its golden-angle direction in 3D.
 */
function FlyingCoupleCard({
  card,
  progress,
  pointer,
  stageWidth,
}: {
  card: RadialTunnelCardData;
  progress: MotionValue<number>;
  pointer: { x: MotionValue<number>; y: MotionValue<number> };
  stageWidth: number;
}) {
  const staggerSpan = 0.56;
  const start = (card.index / TUNNEL_COUNT) * (1 - staggerSpan);
  const end = start + staggerSpan;

  const localProgress = useTransform(progress, [start, end], [0, 1]);

  // Burst outward radially from behind center while gliding forward in Z
  const spreadScale = Math.min(1, stageWidth / 440);
  const targetX = card.angleCos * card.radiusX * spreadScale;
  const targetY = card.angleSin * card.radiusY * spreadScale;

  const z = useTransform(localProgress, [0, 1], [-520, 220]);
  const radial = useTransform(localProgress, [0, 0.2, 1], [0.18, 0.42, 1.15]);
  const opacity = useTransform(
    localProgress,
    [0, 0.14, 0.72, 0.96],
    [0, 0.88, 0.78, 0]
  );

  const transform = useTransform(
    [z, radial, pointer.x, pointer.y],
    ([currZ, r, px, py]: number[]) => {
      const offsetX = targetX * r - px * 16;
      const offsetY = targetY * r - py * 16;
      const tilt = card.rotationZ * (0.4 + r * 0.6);
      return `translate3d(calc(-50% + ${offsetX}px), calc(-50% + ${offsetY}px), ${currZ}px) rotateZ(${tilt}deg)`;
    }
  );

  return (
    <motion.div
      aria-hidden="true"
      style={{
        width: Math.max(122, Math.min(156, stageWidth * 0.34)),
        transform,
        opacity,
        zIndex: 2,
        background: "#FAF6EF",
        padding: "7px 7px 14px 7px",
        border: "1.2px solid rgba(197, 160, 89, 0.48)",
        borderRadius: 14,
        boxShadow:
          "0 18px 40px rgba(115, 25, 36, 0.16), 0 8px 16px rgba(0,0,0,0.08)",
      }}
      className="pointer-events-none absolute left-1/2 top-1/2 select-none will-change-transform"
    >
      <div className="relative aspect-square w-full overflow-hidden rounded-[9px] bg-[#EDE4D4]">
        <Image
          src={COUPLE_PHOTO_SRC}
          alt=""
          fill
          unoptimized
          sizes="160px"
          className="block object-cover object-[50%_18%]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: "rgba(197, 160, 89, 0.12)",
            mixBlendMode: "multiply",
          }}
        />
      </div>
    </motion.div>
  );
}

const headerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.25,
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

export const MomentsInTimeSection = React.forwardRef<HTMLElement>(
  function MomentsInTimeSection(_, forwardedRef) {
    const sectionRef = useRef<HTMLElement>(null);
    const stageRef = useRef<HTMLDivElement>(null);
    const reduce = useReducedMotion();
    const pointer = useCameraParallax(!reduce);
    const [stageWidth, setStageWidth] = useState(440);

    const setRefs = (node: HTMLElement | null) => {
      sectionRef.current = node;
      if (typeof forwardedRef === "function") {
        forwardedRef(node);
      } else if (forwardedRef) {
        forwardedRef.current = node;
      }
    };

    useEffect(() => {
      const el = stageRef.current;
      if (!el) return;

      const update = () => {
        setStageWidth(el.clientWidth || 440);
      };

      update();
      const ro = new ResizeObserver(update);
      ro.observe(el);
      return () => ro.disconnect();
    }, []);

    // Scroll-scrubbed progress across the tall sticky wrapper (no wheel trap)
    const { scrollYProgress } = useScroll({
      target: sectionRef,
      offset: ["start start", "end end"],
    });

    const smoothProgress = useSpring(scrollYProgress, {
      stiffness: 75,
      damping: 26,
      mass: 0.55,
      restDelta: 0.0001,
    });

    // Center couple card stays anchored in place with a gentle breathing scale
    const centerScale = useTransform(
      smoothProgress,
      [0, 0.5, 1],
      [0.95, 1.02, 1]
    );
    const centerRotate = useTransform(smoothProgress, [0, 0.5, 1], [-1.5, 0, -1]);
    const promptOpacity = useTransform(smoothProgress, [0, 0.14], [0.95, 0]);
    const ringScale = useTransform(smoothProgress, [0, 1], [0.88, 1.24]);
    const ringOpacity = useTransform(
      smoothProgress,
      [0, 0.25, 0.8, 1],
      [0.35, 0.75, 0.65, 0.25]
    );

    return (
      <section
        ref={setRefs}
        aria-label="Moments in Time"
        className="relative w-full bg-[#F8F3EA]"
        style={{ height: reduce ? "100svh" : "235svh" }}
      >
        {/* Sticky 100svh viewport where the 3D tunnel unfolds as you scroll */}
        <div
          ref={stageRef}
          className="sticky top-0 flex h-[100svh] w-full flex-col items-center overflow-hidden bg-[#F8F3EA]"
        >
          {/* Warm ivory parchment with symmetrical top & bottom damask crests */}
          <Image
            src="/images/moments-bg.jpg"
            alt=""
            aria-hidden="true"
            fill
            unoptimized
            sizes="(max-width: 1024px) 100vw, 480px"
            className="pointer-events-none z-0 object-cover object-center opacity-95"
          />

          {/* Full-width top floral border cutout */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[-6px] z-[20] w-full select-none"
          >
            <Image
              src="/images/moments-top-floral.png"
              alt="Watercolor floral garland of blush hibiscus, orchids, pink lilies, and sage leaves"
              width={1200}
              height={580}
              unoptimized
              priority
              className="block h-auto w-full object-contain object-top drop-shadow-[0_10px_18px_rgba(70,50,24,0.14)]"
            />
          </div>

          {/* Ambient falling watercolor rose petals */}
          <RosePetals count={10} />

          {/* Header positioned cleanly beneath the floral garland */}
          <motion.div
            variants={headerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: false, amount: 0.2 }}
            className="relative z-[25] shrink-0 px-[20px] pt-[clamp(142px,34vw,176px)] text-center"
          >
            <motion.p
              variants={itemVariants}
              className="mb-[3px] font-[family-name:var(--font-cinzel)] text-[11px] font-semibold leading-[1.4] tracking-[0.26em] text-[#8B6834] uppercase"
              style={{ textShadow: "0 1px 10px rgba(248,243,234,0.95)" }}
            >
              OUR SACRED STORY
            </motion.p>

            <motion.h2
              variants={itemVariants}
              className="mb-[4px] font-[family-name:var(--font-cinzel)] font-normal leading-[1.12] tracking-[0.04em] text-[#731924] uppercase"
              style={{
                fontSize: "clamp(1.75rem, 4.6vw, 2.2rem)",
                textShadow: "0 1px 10px rgba(248,243,234,0.95)",
              }}
            >
              Moments in Time
            </motion.h2>

            <motion.div
              variants={itemVariants}
              className="mb-[6px] flex justify-center"
            >
              <LotusDivider width={120} />
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="mx-auto max-w-[330px] font-[family-name:var(--font-cormorant)] italic font-normal leading-[1.4] text-[#352520]"
              style={{
                fontSize: "clamp(13.5px, 3.3vw, 15.5px)",
                textShadow: "0 1px 8px rgba(248,243,234,0.95)",
              }}
            >
              A few cherished moments holding a lifetime of sacred devotion and
              joy.
            </motion.p>
          </motion.div>

          {/* 3D Perspective Tunnel Stage */}
          <div
            className="relative z-[10] flex w-full flex-1 items-center justify-center"
            style={{
              perspective: "920px",
              transformStyle: "preserve-3d",
            }}
          >
            {/* Subtle gilded concentric depth ring guides inspired by Perspective Tunnel Hero */}
            <motion.div
              aria-hidden="true"
              style={{ scale: ringScale, opacity: ringOpacity }}
              className="pointer-events-none absolute h-[250px] w-[250px] rounded-full border border-[#C5A059]/35"
            />
            <motion.div
              aria-hidden="true"
              style={{ scale: ringScale, opacity: ringOpacity }}
              className="pointer-events-none absolute h-[345px] w-[345px] rounded-full border border-dashed border-[#C5A059]/30"
            />

            {/* Copies of the couple photo flying outward in 3D space in all directions */}
            {!reduce && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{ transformStyle: "preserve-3d" }}
              >
                {TUNNEL_CARDS.map((card) => (
                  <FlyingCoupleCard
                    key={card.index}
                    card={card}
                    progress={smoothProgress}
                    pointer={pointer}
                    stageWidth={stageWidth}
                  />
                ))}
              </div>
            )}

            {/* Stationary Center Anchor Card (stays right here while copies burst outward) */}
            <motion.div
              className="relative z-[12] will-change-transform"
              style={{
                width: "66%",
                maxWidth: 278,
                scale: centerScale,
                rotate: centerRotate,
                transformStyle: "preserve-3d",
                background: "#FAF6EF",
                padding: "9px 9px 20px 9px",
                border: "1.5px solid rgba(197, 160, 89, 0.55)",
                borderRadius: 18,
                boxShadow:
                  "0 26px 60px rgba(115, 25, 36, 0.18), 0 12px 24px rgba(0,0,0,0.09), inset 0 1px 0 rgba(255,255,255,0.75)",
              }}
            >
              <GoldTape
                width={68}
                height={21}
                rotate={-5}
                style={{ top: -11, left: 24 }}
              />
              <GoldTape
                width={68}
                height={21}
                rotate={4}
                style={{ bottom: -11, right: 26 }}
              />
              <PolaroidPhotoFrame
                src={COUPLE_PHOTO_SRC}
                alt={COUPLE_PHOTO_ALT}
              />
            </motion.div>
          </div>

          {/* Subtle scroll prompt fading out as the tunnel opens */}
          {!reduce && (
            <motion.div
              aria-hidden="true"
              style={{ opacity: promptOpacity }}
              className="pointer-events-none relative z-[25] mb-[18px] flex shrink-0 flex-col items-center gap-[4px] font-[family-name:var(--font-cinzel)] text-[9.5px] font-semibold tracking-[0.26em] text-[#8B6834] uppercase"
            >
              <span>Scroll to Unfold</span>
              <span className="h-[16px] w-px bg-gradient-to-b from-[#C5A059] to-transparent" />
            </motion.div>
          )}
        </div>
      </section>
    );
  }
);
