"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  DamaskParchmentBg,
  LotusDivider,
  parchmentTextShadow,
} from "./InvitationOrnaments";

const footerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.05,
    },
  },
};

const footerItem = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

/**
 * Phase 8B: Unified watercolor floral & warm antique-gold brass lantern footer.
 * Matches the Moments in Time theme completely: warm ivory damask parchment
 * (#F8F3EA), hand-painted blush lilies / pale hibiscus / peach orchids / sage
 * foliage blended with mix-blend-multiply, Cinzel antique-gold eyebrow,
 * LotusDivider, Cormorant Garamond italic tagline, and crimson script credit.
 */
export function WeddingFooter() {
  return (
    <footer
      aria-label="Invitation Footer"
      className="relative flex min-h-[430px] w-full flex-col justify-end overflow-hidden bg-[#F8F3EA] px-5 pb-[calc(30px+env(safe-area-inset-bottom,0px))] pt-[248px] text-center sm:min-h-[475px] sm:pb-[38px] sm:pt-[276px]"
    >
      {/* Unified warm ivory damask parchment anchored to bottom crest */}
      <DamaskParchmentBg position="bottom" opacity={0.95} withTopFade />

      {/* Delicate edge-to-edge hanging watercolor floral & brass lantern swag */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, y: -6 }}
        whileInView={{ opacity: 0.98, y: 0 }}
        viewport={{ once: false, amount: 0.12 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-x-[-2%] top-[-6px] z-[2] select-none"
      >
        <motion.div
          animate={{
            rotate: [-0.8, 0.8, -0.8],
            x: [-1.5, 1.5, -1.5],
          }}
          transition={{ duration: 7.2, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "top center" }}
          className="relative aspect-[4/3] w-full"
        >
          <Image
            src="/images/theme-footer-garland.jpg"
            alt="Watercolor hanging blush lilies, hibiscus, orchids, sage foliage, and warm antique-gold lanterns"
            fill
            unoptimized
            sizes="(max-width: 1024px) 104vw, 500px"
            className="object-contain object-top mix-blend-multiply"
          />

          {/* Soft flickering candlelight glow inside left antique-gold lantern */}
          <motion.span
            animate={{
              opacity: [0.35, 0.82, 0.44, 0.76, 0.35],
              scale: [0.92, 1.18, 0.96, 1.12, 0.92],
            }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-[45%] top-[55%] h-[40px] w-[40px] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(255,222,140,0.68) 0%, rgba(235,180,104,0.22) 52%, transparent 74%)",
            }}
          />

          {/* Soft flickering candlelight glow inside right antique-gold lantern */}
          <motion.span
            animate={{
              opacity: [0.38, 0.86, 0.4, 0.8, 0.38],
              scale: [0.94, 1.2, 0.96, 1.14, 0.94],
            }}
            transition={{
              duration: 3.8,
              delay: 0.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute left-[55%] top-[48%] h-[40px] w-[40px] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(255,224,148,0.72) 0%, rgba(235,180,104,0.24) 52%, transparent 74%)",
            }}
          />
        </motion.div>
      </motion.div>

      {/* Delicate floating gold stardust sparkles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[3] overflow-hidden"
      >
        {[
          { left: "14%", top: "24%", delay: 0.2, duration: 2.9 },
          { left: "86%", top: "26%", delay: 0.9, duration: 3.3 },
          { left: "26%", top: "58%", delay: 1.4, duration: 3.0 },
          { left: "74%", top: "62%", delay: 0.5, duration: 3.4 },
        ].map((sp, i) => (
          <motion.span
            key={i}
            style={{
              position: "absolute",
              left: sp.left,
              top: sp.top,
              fontSize: 9,
              color: "#DFBA62",
              textShadow: "0 0 8px rgba(235, 196, 114, 0.78)",
              lineHeight: 1,
            }}
            animate={{
              opacity: [0.15, 0.85, 0.15],
              scale: [0.7, 1.2, 0.7],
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

      {/* Unified footer lockup matching Moments in Time typography & palette */}
      <motion.div
        variants={footerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.2 }}
        className="relative z-10 mx-auto flex max-w-[320px] flex-col items-center px-4 py-2"
      >
        {/* 1. Tagline in Devanagari serif */}
        <motion.p
          variants={footerItem}
          className="mb-[10px] max-w-[290px] font-[family-name:var(--font-devanagari-serif)] text-[13.5px] font-normal leading-[1.6] text-[#352520]"
          style={parchmentTextShadow}
        >
          दोन जीवांच्या सुंदर नव्या प्रवासाचा शुभारंभ.
          <br />
          आपले प्रेम व आशीर्वाद सदैव सोबत असू द्या.
        </motion.p>

        {/* 2. Shared Golden Lotus Divider */}
        <motion.div variants={footerItem} className="mb-[10px]">
          <LotusDivider width={116} />
        </motion.div>

        {/* 3. Eyebrow */}
        <motion.p
          variants={footerItem}
          className="mb-[4px] font-[family-name:var(--font-devanagari-serif)] text-[11.5px] font-semibold text-[#8B6834]"
          style={parchmentTextShadow}
        >
          निर्मिती
        </motion.p>

        {/* 4. Brand Lockup in Parisienne crimson script */}
        <motion.a
          variants={footerItem}
          href="#hero"
          className="flex flex-row items-center justify-center no-underline transition-opacity hover:opacity-85"
        >
          <span
            className="font-[family-name:var(--font-script)] font-normal leading-none tracking-[0.02em] text-[#731924]"
            style={{
              fontSize: "clamp(30px, 8vw, 36px)",
              ...parchmentTextShadow,
            }}
          >
            Avhad Enterprises
          </span>
        </motion.a>
      </motion.div>
    </footer>
  );
}
