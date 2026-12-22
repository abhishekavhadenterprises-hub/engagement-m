"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { RosePetals } from "./RosePetals";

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
 * Exact gold washi tape strip from Southern Serenade (Component j).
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
 * Exact crimson wax seal lotus medallion on Card 2 (Component M).
 */
function CrimsonWaxSeal() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        top: "20%",
        right: -22,
        width: 48,
        height: 48,
        borderRadius: "50%",
        background:
          "radial-gradient(circle at 35% 35%, #8A2230 0%, #731924 70%, #501018 100%)",
        border: "2px solid #C5A059",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow:
          "0 8px 20px rgba(115, 25, 36, 0.4), inset 0 1px 2px rgba(255,255,255,0.4)",
        zIndex: 12,
        pointerEvents: "none",
      }}
    >
      <svg
        viewBox="0 0 24 24"
        width="24"
        height="24"
        fill="none"
        stroke="#C5A059"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d="M12 3 C13.5 6.5, 16 9, 12 14 C8 9, 10.5 6.5, 12 3 Z"
          fill="rgba(197, 160, 89, 0.25)"
        />
        <path
          d="M12 14 C15 11, 19 12, 21 16 C17 17.5, 14 16, 12 14 Z"
          fill="rgba(197, 160, 89, 0.2)"
        />
        <path
          d="M12 14 C9 11, 5 12, 3 16 C7 17.5, 10 16, 12 14 Z"
          fill="rgba(197, 160, 89, 0.2)"
        />
        <circle cx="12" cy="14" r="1.5" fill="#C5A059" />
      </svg>
    </div>
  );
}

/**
 * Exact polaroid inner photo frame with gold multiply tint and film grain (Component P).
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
        sizes="(max-width: 480px) 86vw, 335px"
        className="block object-cover object-center"
      />
      {/* Warm gold multiply tint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[12px]"
        style={{
          background: "rgba(197, 160, 89, 0.12)",
          mixBlendMode: "multiply",
        }}
      />
      {/* Subtle film grain overlay */}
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



const headerVariants = {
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

export const MomentsInTimeSection = React.forwardRef<HTMLElement>(
  function MomentsInTimeSection(_, forwardedRef) {
    const sectionRef = useRef<HTMLElement>(null);

    const setRefs = (node: HTMLElement | null) => {
      sectionRef.current = node;
      if (typeof forwardedRef === "function") {
        forwardedRef(node);
      } else if (forwardedRef) {
        forwardedRef.current = node;
      }
    };

    const { scrollYProgress } = useScroll({
      target: sectionRef,
      offset: ["start 85%", "center center"],
    });

    const smooth = useSpring(scrollYProgress, {
      stiffness: 42,
      damping: 16,
      mass: 1.2,
    });

    const card1Opacity = useTransform(smooth, [0, 0.45], [0, 1]);
    const card1X = useTransform(smooth, [0, 0.6], [-280, 0]);

    const card2Opacity = useTransform(smooth, [0.18, 0.6], [0, 1]);
    const card2X = useTransform(smooth, [0.18, 0.78], [280, 0]);

    const card3Opacity = useTransform(smooth, [0.36, 0.75], [0, 1]);
    const card3X = useTransform(smooth, [0.36, 0.96], [-280, 0]);

    return (
      <section
        ref={setRefs}
        className="relative box-border flex min-h-[100svh] w-full flex-col items-center overflow-hidden bg-[#F8F3EA] pb-[90px] pt-[clamp(182px,45vw,226px)]"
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

        {/* Full-width top floral border cutout (orchids, hibiscus, lilies & sage leaves) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[-6px] z-[2] w-full select-none"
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

        {/* Ambient falling watercolor rose petals (count=14) */}
        <RosePetals count={14} />

        {/* Header stagger reveal */}
        <motion.div
          variants={headerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.15 }}
          className="relative z-[2] mb-[36px] px-[20px] text-center"
        >
          <motion.p
            variants={itemVariants}
            className="mb-[6px] font-[family-name:var(--font-cinzel)] text-[12px] font-semibold leading-[1.5] tracking-[0.26em] text-[#8B6834] uppercase"
          >
            OUR SACRED STORY
          </motion.p>

          <motion.h2
            variants={itemVariants}
            className="mb-[10px] font-[family-name:var(--font-cinzel)] font-normal leading-[1.15] tracking-[0.04em] text-[#731924] uppercase"
            style={{ fontSize: "clamp(2.0rem, 5.2vw, 2.7rem)" }}
          >
            Moments in Time
          </motion.h2>

          <motion.div
            variants={itemVariants}
            className="mb-[12px] flex justify-center"
          >
            <LotusDivider width={135} />
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="mx-auto max-w-[380px] font-[family-name:var(--font-cormorant)] italic font-normal leading-[1.5] text-[#352520]"
            style={{ fontSize: "clamp(14px, 3.5vw, 17px)" }}
          >
            A few cherished moments holding a lifetime of sacred devotion and
            joy.
          </motion.p>
        </motion.div>

        {/* Overlapping 3-card polaroid stack with scroll-scrubbed slide-ins */}
        <div className="relative z-[2] mx-auto box-border flex w-full max-w-[440px] flex-col items-center justify-center px-[20px]">
          {/* Card 1: Top-left tilted groom portrait */}
          <motion.div
            className="relative will-change-[transform,opacity]"
            style={{
              width: "82%",
              maxWidth: 320,
              marginRight: "16%",
              rotate: -4,
              zIndex: 1,
              opacity: card1Opacity,
              x: card1X,
              background: "#FAF6EF",
              padding: "10px 10px 22px 10px",
              border: "1.5px solid rgba(197, 160, 89, 0.45)",
              borderRadius: 18,
              boxShadow:
                "0 24px 60px rgba(115, 25, 36, 0.12), 0 12px 24px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.7)",
            }}
          >
            <GoldTape
              width={74}
              height={24}
              rotate={-6}
              style={{ top: -12, left: 28 }}
            />
            <GoldTape
              width={80}
              height={24}
              rotate={-3}
              style={{ bottom: -12, right: 32 }}
            />
            <PolaroidPhotoFrame
              src="/images/story-photo-1.jpg"
              alt="Smiling South Indian groom in ivory embroidered sherwani amid marigold and jasmine garlands"
            />
          </motion.div>

          {/* Card 2: Middle-right overlapping bride portrait with crimson wax seal */}
          <motion.div
            className="relative will-change-[transform,opacity]"
            style={{
              width: "86%",
              maxWidth: 335,
              marginLeft: "16%",
              marginTop: "-20%",
              rotate: 5,
              zIndex: 2,
              opacity: card2Opacity,
              x: card2X,
              background: "#FAF6EF",
              padding: "10px 10px 22px 10px",
              border: "1.5px solid rgba(197, 160, 89, 0.45)",
              borderRadius: 18,
              boxShadow:
                "0 32px 75px rgba(115, 25, 36, 0.16), 0 16px 30px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,0.7)",
            }}
          >
            <CrimsonWaxSeal />
            <PolaroidPhotoFrame
              src="/images/story-photo-2.jpg"
              alt="Smiling South Indian bride in crimson silk saree and gold temple jewelry amid marigold and jasmine garlands"
            />
          </motion.div>

          {/* Card 3: Bottom-left overlapping couple portrait */}
          <motion.div
            className="relative will-change-[transform,opacity]"
            style={{
              width: "84%",
              maxWidth: 320,
              marginRight: "18%",
              marginTop: "-20%",
              rotate: -3.5,
              zIndex: 3,
              opacity: card3Opacity,
              x: card3X,
              background: "#FAF6EF",
              padding: "10px 10px 22px 10px",
              border: "1.5px solid rgba(197, 160, 89, 0.45)",
              borderRadius: 18,
              boxShadow:
                "0 24px 55px rgba(115, 25, 36, 0.12), 0 12px 22px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.7)",
            }}
          >
            <GoldTape
              width={76}
              height={24}
              rotate={4}
              style={{ bottom: -12, left: 36 }}
            />
            <PolaroidPhotoFrame
              src="/images/story-photo-3.jpg"
              alt="South Indian bride and groom smiling warmly together amid marigold and jasmine garlands"
            />
          </motion.div>
        </div>
      </section>
    );
  }
);
