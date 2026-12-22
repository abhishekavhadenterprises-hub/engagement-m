"use client";

import React, { useId, useRef } from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";

/**
 * Shared 3-shape downward golden lotus divider extracted from Southern Serenade (Component E).
 */
function LotusDivider({ width = 104 }: { width?: number }) {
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

const stackVariants = {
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
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const ARCH_SPARKLES = [
  { left: "26%", top: "20%", size: 8, delay: 0.2, duration: 3.1 },
  { left: "74%", top: "22%", size: 9, delay: 0.9, duration: 2.8 },
  { left: "20%", top: "54%", size: 7, delay: 1.5, duration: 3.4 },
  { left: "79%", top: "48%", size: 8, delay: 0.6, duration: 3.0 },
  { left: "63%", top: "61%", size: 7, delay: 1.2, duration: 2.9 },
];

interface BloomingLotusProps {
  progress: MotionValue<number>;
  side: "left" | "right" | "bottom";
  /** Position & width as percentage strings relative to the 9:16 section */
  style: React.CSSProperties;
  /** Final resting rotation angle (deg) */
  angle: number;
  /** Stagger offset (0..0.22) so lotuses ripple smoothly as you scroll */
  stagger: number;
  /** Subtle breathing sway duration (s) */
  swayDuration?: number;
  /** If true, keeps the lotus in a graceful bud / half-open state */
  stayBud?: boolean;
  /** Show organic painted curved stem anchored toward the card edge */
  withStem?: boolean;
  /** Mirror horizontally for organic variety */
  flipX?: boolean;
  /** Layer depth */
  zIndex?: number;
}

/**
 * Scroll-linked botanical lotus that glides in smoothly from the left/right
 * edge (or bottom) as a tightly closed pink lotus bud, then smoothly unfurls
 * petal-by-petal into a full blooming lotus with a warm golden stamen glow.
 */
function BloomingLotus({
  progress,
  side,
  style,
  angle,
  stagger,
  swayDuration = 5.8,
  stayBud = false,
  withStem = true,
  flipX = false,
  zIndex = 6,
}: BloomingLotusProps) {
  const uid = useId().replace(/:/g, "");
  // Phase 1: enter cleanly from edge in bud form
  const enterStart = Math.min(0.45, stagger);
  const enterEnd = Math.min(0.75, enterStart + 0.42);
  // Phase 2: bud unfurls into full bloom smoothly as it settles
  const bloomStart = Math.min(0.72, enterStart + 0.34);
  const bloomEnd = Math.min(1, bloomStart + 0.42);

  const slideDist = side === "left" ? -115 : side === "right" ? 115 : 0;
  const riseDist = side === "bottom" ? 85 : 14;
  const startRotate =
    side === "left" ? angle - 26 : side === "right" ? angle + 26 : angle - 8;

  const x = useTransform(progress, [enterStart, enterEnd], [`${slideDist}%`, "0%"]);
  const y = useTransform(progress, [enterStart, enterEnd], [`${riseDist}%`, "0%"]);
  const rotate = useTransform(progress, [enterStart, enterEnd], [startRotate, angle]);
  const entryOpacity = useTransform(
    progress,
    [enterStart, enterStart + 0.14],
    [0, 1]
  );

  // Bud stage transforms (gently widens & dissolves as petals open)
  const budOpacity = useTransform(
    progress,
    stayBud ? [0, 1] : [bloomStart + 0.04, bloomStart + 0.30],
    stayBud ? [1, 1] : [1, 0]
  );
  const budScaleX = useTransform(
    progress,
    stayBud ? [bloomStart, bloomEnd] : [bloomStart, bloomStart + 0.30],
    stayBud ? [0.96, 1.06] : [1, 1.36]
  );
  const budScaleY = useTransform(
    progress,
    stayBud ? [bloomStart, bloomEnd] : [bloomStart, bloomStart + 0.30],
    stayBud ? [0.96, 1.02] : [1, 0.84]
  );

  // Transitional outer petals fanning outward from closed bud silhouette
  const outerPetalOpacity = useTransform(
    progress,
    [bloomStart - 0.04, bloomStart + 0.14, bloomEnd],
    stayBud ? [0, 0.32, 0.28] : [0, 0.85, 0]
  );
  const leftPetalRotate = useTransform(
    progress,
    [bloomStart - 0.04, bloomEnd],
    stayBud ? [0, -14] : [6, -42]
  );
  const rightPetalRotate = useTransform(
    progress,
    [bloomStart - 0.04, bloomEnd],
    stayBud ? [0, 14] : [-6, 42]
  );
  const petalScale = useTransform(
    progress,
    [bloomStart - 0.04, bloomEnd],
    stayBud ? [0.8, 0.92] : [0.72, 1.15]
  );

  // Full open bloom unfurling outward from its stem receptacle
  const bloomOpacity = useTransform(
    progress,
    [bloomStart, bloomStart + 0.26, bloomEnd],
    stayBud ? [0, 0, 0] : [0, 0.85, 1]
  );
  const bloomScaleX = useTransform(
    progress,
    [bloomStart, bloomEnd],
    [0.32, 1]
  );
  const bloomScaleY = useTransform(
    progress,
    [bloomStart, bloomEnd],
    [0.7, 1]
  );

  // Soft warm sunlight shimmer radiating from the newly opened golden center
  const glowOpacity = useTransform(
    progress,
    [bloomStart + 0.18, bloomEnd],
    stayBud ? [0, 0] : [0, 0.55]
  );

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute select-none will-change-transform"
      style={{
        ...style,
        zIndex,
        x,
        y,
        rotate,
        opacity: entryOpacity,
        transformOrigin:
          side === "left"
            ? "10% 88%"
            : side === "right"
              ? "90% 88%"
              : "50% 95%",
      }}
    >
      {/* Gentle continuous breeze sway once resting */}
      <motion.div
        animate={{ rotate: [-1.4, 1.4, -1.4] }}
        transition={{
          duration: swayDuration,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative w-full"
        style={{
          aspectRatio: "1 / 1.05",
          transformOrigin: "50% 90%",
          transform: flipX ? "scaleX(-1)" : undefined,
        }}
      >
        {/* Slender curved botanical stem anchoring bloom cleanly to the side edge */}
        {withStem && (
          <svg
            viewBox="0 0 120 120"
            className="pointer-events-none absolute -bottom-[58%] left-1/2 h-[78%] w-[108%] -translate-x-1/2 overflow-visible"
            fill="none"
          >
            <defs>
              <linearGradient
                id={`stem-${uid}`}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#7C8D52" />
                <stop offset="55%" stopColor="#5E6E3B" />
                <stop offset="100%" stopColor="#46542B" />
              </linearGradient>
            </defs>
            <path
              d={
                side === "left"
                  ? "M60 0 C56 38, 34 72, -16 118"
                  : side === "right"
                    ? "M60 0 C64 38, 86 72, 136 118"
                    : "M60 0 C58 40, 62 76, 60 120"
              }
              stroke={`url(#stem-${uid})`}
              strokeWidth="4.4"
              strokeLinecap="round"
            />
          </svg>
        )}

        {/* Warm sunlit aura around the golden center once bloom opens */}
        {!stayBud && (
          <motion.div
            className="pointer-events-none absolute left-1/2 top-[48%] h-[68%] w-[68%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[12px]"
            style={{
              opacity: glowOpacity,
              background:
                "radial-gradient(circle, rgba(255,232,166,0.72) 0%, rgba(244,186,204,0.28) 48%, transparent 74%)",
            }}
          />
        )}

        {/* Transitional fanning outer left & right watercolor petals */}
        <motion.svg
          viewBox="0 0 100 110"
          className="pointer-events-none absolute bottom-[6%] left-[24%] h-[78%] w-[52%]"
          style={{
            transformOrigin: "50% 96%",
            rotate: leftPetalRotate,
            scale: petalScale,
            opacity: outerPetalOpacity,
          }}
        >
          <path
            d="M50 104 C16 86, 6 44, 24 8 C46 28, 56 64, 50 104 Z"
            fill={`url(#petalL-${uid})`}
          />
          <defs>
            <linearGradient id={`petalL-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#D64878" />
              <stop offset="48%" stopColor="#F2A4BE" />
              <stop offset="100%" stopColor="#F9EFEA" />
            </linearGradient>
          </defs>
        </motion.svg>

        <motion.svg
          viewBox="0 0 100 110"
          className="pointer-events-none absolute bottom-[6%] right-[24%] h-[78%] w-[52%]"
          style={{
            transformOrigin: "50% 96%",
            rotate: rightPetalRotate,
            scale: petalScale,
            opacity: outerPetalOpacity,
          }}
        >
          <path
            d="M50 104 C84 86, 94 44, 76 8 C54 28, 44 64, 50 104 Z"
            fill={`url(#petalR-${uid})`}
          />
          <defs>
            <linearGradient id={`petalR-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#D64878" />
              <stop offset="48%" stopColor="#F2A4BE" />
              <stop offset="100%" stopColor="#F9EFEA" />
            </linearGradient>
          </defs>
        </motion.svg>

        {/* Stage 1: Real painted tightly closed pink lotus bud */}
        <motion.div
          className="absolute bottom-[6%] left-1/2 h-[88%] w-[52%] -translate-x-1/2 will-change-transform"
          style={{
            transformOrigin: "50% 94%",
            opacity: budOpacity,
            scaleX: budScaleX,
            scaleY: budScaleY,
          }}
        >
          <Image
            src="/images/venue-lotus-bud.png"
            alt=""
            fill
            unoptimized
            sizes="160px"
            className="object-contain object-bottom drop-shadow-[0_6px_12px_rgba(115,25,36,0.16)]"
          />
        </motion.div>

        {/* Stage 2: Real painted fully open pink lotus bloom unfolding smoothly */}
        {!stayBud && (
          <motion.div
            className="absolute bottom-[4%] left-1/2 h-[84%] w-[108%] -translate-x-1/2 will-change-transform"
            style={{
              transformOrigin: "50% 90%",
              opacity: bloomOpacity,
              scaleX: bloomScaleX,
              scaleY: bloomScaleY,
            }}
          >
            <Image
              src="/images/venue-lotus-open.png"
              alt=""
              fill
              unoptimized
              sizes="240px"
              className="object-contain object-bottom drop-shadow-[0_8px_16px_rgba(115,25,36,0.18)]"
            />
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
}

/**
 * Animated Royal Indian Peacock featuring:
 * 1. Glorious fanned tail plumage sweeping open, shimmering gently, then smoothly closing.
 * 2. Seamless dual-layer curved cobalt neck & crown crest tilting/nodding gracefully.
 */
function AnimatedPeacock() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-[2%] right-[1%] z-[5] w-[41%] select-none"
      style={{ aspectRatio: "573 / 940" }}
    >
      {/* 1. Wide-open semicircular peacock feather fan (sweeps open → breathes → closes smoothly) */}
      <motion.div
        className="pointer-events-none absolute -left-[29%] bottom-[44%] z-[1] w-[148%] will-change-transform"
        style={{
          aspectRatio: "1110 / 798",
          transformOrigin: "50% 88%",
        }}
        initial={{ scale: 0.16, opacity: 0, rotate: 14 }}
        animate={{
          scale: [0.16, 0.16, 1.0, 1.04, 0.99, 0.16, 0.16],
          opacity: [0, 0, 1, 1, 1, 0, 0],
          rotate: [14, 14, -3, 2, -2, 14, 14],
        }}
        transition={{
          duration: 8.6,
          repeat: Infinity,
          ease: "easeInOut",
          times: [0, 0.14, 0.36, 0.56, 0.68, 0.88, 1],
        }}
      >
        <Image
          src="/images/venue-peacock-fan.png"
          alt=""
          fill
          unoptimized
          sizes="340px"
          className="object-contain object-bottom drop-shadow-[0_6px_14px_rgba(18,52,58,0.22)]"
        />
      </motion.div>

      {/* Subtle breathing body motion (shoulders, rose wing, legs, folded cascading train) */}
      <motion.div
        className="absolute inset-0 z-[2] will-change-transform"
        style={{ transformOrigin: "35% 75%" }}
        animate={{
          y: [0, -1.5, 0],
          scaleY: [1, 1.012, 1],
        }}
        transition={{
          duration: 4.3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {/* 2. Peacock body & folded tail (head masked out smoothly so no ghost head appears) */}
        <div
          className="absolute inset-0"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, transparent 21%, black 26%, black 100%)",
            maskImage:
              "linear-gradient(to bottom, transparent 0%, transparent 21%, black 26%, black 100%)",
          }}
        >
          <Image
            src="/images/venue-peacock-body.png"
            alt="Royal blue Indian peacock standing beside pink lotuses"
            fill
            unoptimized
            sizes="220px"
            className="object-contain object-bottom drop-shadow-[0_6px_14px_rgba(22,40,65,0.18)]"
          />
        </div>

        {/* 3. Seamless moving head & upper curved blue neck pivoting at mid-neck overlap */}
        <motion.div
          className="absolute inset-0 z-[3] will-change-transform"
          style={{
            transformOrigin: "14% 27%",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 0%, black 23%, transparent 28.5%, transparent 100%)",
            maskImage:
              "linear-gradient(to bottom, black 0%, black 23%, transparent 28.5%, transparent 100%)",
          }}
          animate={{
            rotate: [0, -6.5, 1.5, 5.5, -2.5, 0],
            y: [0, -1.2, 0.4, -0.6, 0.4, 0],
          }}
          transition={{
            duration: 5.4,
            repeat: Infinity,
            ease: "easeInOut",
            times: [0, 0.22, 0.44, 0.68, 0.86, 1],
          }}
        >
          <Image
            src="/images/venue-peacock-body.png"
            alt=""
            fill
            unoptimized
            sizes="220px"
            className="object-contain object-bottom"
          />
        </motion.div>
      </motion.div>
    </div>
  );
}

interface CelebrationVenueSectionProps {
  mapUrl?: string;
}

/**
 * Phase 5: "CELEBRATION VENUE" / "SRI NARAYANA VANAM" (#venue)
 * Based on the Pinterest scalloped sandstone arch & royal peacock cutout
 * (`https://pin.it/3auK5AH3q`). On scroll, matching painted pink lotus buds
 * glide smoothly in from both sides and unfurl petal-by-petal into full blooms
 * around the clean carved arch while keeping all typography, QR code, CTA,
 * and the royal blue peacock completely unobstructed.
 */
export function CelebrationVenueSection({
  mapUrl = "https://www.google.com/maps/search/?api=1&query=Financial+District+Gachibowli+Hyderabad+Telangana",
}: CelebrationVenueSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 92%", "center 48%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 65,
    damping: 20,
    mass: 0.55,
  });

  return (
    <section
      ref={sectionRef}
      id="venue"
      aria-label="Engagement Venue - Southern Serenade"
      className="relative aspect-[9/16] w-full overflow-hidden border-y border-[#C5A059]/30 bg-[#F8F3EA]"
    >
      {/* Clean base layer: carved sandstone scalloped arch, gold sprigs & teal lily pads (peacock animated separately) */}
      <Image
        src="/images/venue-arch-no-peacock.jpg"
        alt="Carved sandstone Mughal arch with antique-gold botanical sprigs and teal lotus lily pads"
        fill
        unoptimized
        sizes="(max-width: 1024px) 100vw, 480px"
        className="pointer-events-none z-0 select-none object-cover object-center"
      />

      {/* Animated royal peacock (feathers open & close smoothly + gentle head tilt) */}
      <AnimatedPeacock />

      {/* Seamless edge-less ivory glow at arch center (zero rectangular seam) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse 36% 24% at 52% 38%, rgba(252,250,245,0.42) 0%, rgba(252,250,245,0.14) 55%, transparent 100%)",
        }}
      />

      {/* Delicate ambient gold dust sparkles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] overflow-hidden"
      >
        {ARCH_SPARKLES.map((s, i) => (
          <motion.span
            key={i}
            style={{
              position: "absolute",
              left: s.left,
              top: s.top,
              fontSize: s.size,
              color: "#D9B66C",
              textShadow: "0 0 8px rgba(215, 174, 99, 0.75)",
              lineHeight: 1,
            }}
            animate={{
              opacity: [0.18, 0.85, 0.18],
              scale: [0.75, 1.2, 0.75],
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

      {/* Scroll-linked blooming lotuses entering from BOTH sides as closed buds */}
      {/* LEFT SIDE */}
      <BloomingLotus
        progress={smoothProgress}
        side="left"
        style={{ left: "-2%", top: "12%", width: "22%" }}
        angle={28}
        stagger={0.0}
        swayDuration={5.6}
        zIndex={6}
      />
      <BloomingLotus
        progress={smoothProgress}
        side="left"
        style={{ left: "-6%", top: "30%", width: "28%" }}
        angle={34}
        stagger={0.07}
        swayDuration={6.4}
        flipX
        zIndex={7}
      />
      <BloomingLotus
        progress={smoothProgress}
        side="left"
        style={{ left: "-4%", top: "55%", width: "23%" }}
        angle={18}
        stagger={0.12}
        swayDuration={5.9}
        zIndex={6}
      />
      <BloomingLotus
        progress={smoothProgress}
        side="left"
        style={{ left: "-4%", bottom: "1%", width: "42%" }}
        angle={4}
        stagger={0.16}
        swayDuration={6.8}
        withStem={false}
        zIndex={8}
      />

      {/* RIGHT SIDE */}
      <BloomingLotus
        progress={smoothProgress}
        side="right"
        style={{ right: "-2%", top: "13%", width: "22%" }}
        angle={-28}
        stagger={0.03}
        swayDuration={5.8}
        flipX
        zIndex={6}
      />
      <BloomingLotus
        progress={smoothProgress}
        side="right"
        style={{ right: "-6%", top: "33%", width: "26%" }}
        angle={-32}
        stagger={0.09}
        swayDuration={6.2}
        zIndex={7}
      />
      <BloomingLotus
        progress={smoothProgress}
        side="right"
        style={{ right: "-3%", top: "53%", width: "24%" }}
        angle={-16}
        stagger={0.14}
        swayDuration={6.0}
        flipX
        zIndex={6}
      />

      {/* Upright pink lotus bud rising softly in front of the peacock's lower chest */}
      <BloomingLotus
        progress={smoothProgress}
        side="bottom"
        style={{ left: "42%", bottom: "12%", width: "13%" }}
        angle={-4}
        stagger={0.14}
        swayDuration={5.2}
        stayBud
        withStem
        zIndex={7}
      />

      {/* Centered content stack seated cleanly inside the open ivory arch above the peacock */}
      <motion.div
        variants={stackVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.2 }}
        className="absolute inset-x-0 bottom-[36%] top-[16.5%] z-10 flex flex-col items-center justify-center pl-[25%] pr-[21%] text-center"
      >
        {/* 1. Eyebrow */}
        <motion.p
          variants={itemVariants}
          className="mb-1 font-[family-name:var(--font-cinzel)] text-[8.5px] font-bold leading-[1.4] tracking-[0.22em] text-[#8B6834] uppercase min-[420px]:text-[9.5px]"
        >
          CELEBRATION VENUE
        </motion.p>

        {/* 2. Venue Heading */}
        <motion.h2
          variants={itemVariants}
          className="mb-1 font-[family-name:var(--font-cinzel)] text-[1.15rem] font-normal leading-[1.18] tracking-[0.04em] text-[#731924] uppercase min-[420px]:text-[1.4rem]"
        >
          SRI NARAYANA VANAM
        </motion.h2>

        {/* 3. Golden Lotus Divider */}
        <motion.div variants={itemVariants} className="mb-2 min-[420px]:mb-2.5">
          <LotusDivider width={104} />
        </motion.div>

        {/* 4. Address Lines */}
        <motion.div
          variants={itemVariants}
          className="mb-4 max-w-[235px] min-[420px]:mb-5"
        >
          <p className="mb-[2px] font-[family-name:var(--font-cormorant)] text-[12.5px] font-semibold leading-[1.3] text-[#352520] min-[420px]:text-[14px]">
            Sri Narayana Vanam Mahal,
            <br />
            Financial District
          </p>
          <p className="font-[family-name:var(--font-cormorant)] text-[12px] font-semibold leading-[1.3] text-[#8B6834] min-[420px]:text-[13.5px]">
            Gachibowli, Hyderabad, Telangana
          </p>
        </motion.div>

        {/* 5. GET DIRECTIONS Pill Button */}
        <motion.a
          variants={itemVariants}
          href={mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="inline-flex items-center justify-center gap-[6px] whitespace-nowrap rounded-[30px] bg-[#731924] px-[20px] py-[8.5px] font-[family-name:var(--font-cinzel)] text-[10px] font-bold leading-[16px] tracking-[0.16em] text-[#FDFBF7] no-underline uppercase transition-transform duration-200 min-[420px]:gap-[8px] min-[420px]:px-[24px] min-[420px]:py-[10.5px] min-[420px]:text-[11px] min-[420px]:tracking-[0.18em]"
          style={{
            boxShadow: "0 6px 18px rgba(115, 25, 36, 0.28)",
          }}
        >
          <svg
            viewBox="0 0 24 24"
            width="13"
            height="13"
            fill="#FDFBF7"
            aria-hidden="true"
            className="shrink-0 min-[420px]:h-[14px] min-[420px]:w-[14px]"
          >
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
          </svg>
          GET DIRECTIONS
        </motion.a>
      </motion.div>
    </section>
  );
}
