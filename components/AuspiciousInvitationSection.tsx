"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { RosePetals } from "./RosePetals";
import {
  DamaskParchmentBg,
  DiamondDivider,
  LotusDivider,
  parchmentTextShadow,
} from "./InvitationOrnaments";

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
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const ARCH_SPARKLES = [
  { left: "16%", top: "24%", delay: 0.2, duration: 2.8, size: 9 },
  { left: "34%", top: "10%", delay: 1.1, duration: 3.2, size: 8 },
  { left: "51%", top: "6%", delay: 0.6, duration: 2.9, size: 10 },
  { left: "70%", top: "11%", delay: 1.7, duration: 3.4, size: 8 },
  { left: "84%", top: "25%", delay: 0.9, duration: 3.0, size: 9 },
];

/**
 * Phase 4: "AUSPICIOUS INVITATION" / "Dear Friends & Family" (#welcome)
 * Unified with the Moments in Time aesthetic: warm cotton-ivory damask
 * parchment (#F8F3EA), watercolor blush-lily/hibiscus/orchid/sage arch
 * blended seamlessly via mix-blend-multiply, Cinzel regular crimson headings,
 * antique-gold dividers, and Cormorant Garamond italic prose.
 */
export function AuspiciousInvitationSection() {
  return (
    <section
      id="welcome"
      aria-label="Welcome and Invitation"
      className="relative box-border flex min-h-[720px] w-full flex-col items-center justify-between overflow-hidden bg-[#F8F3EA] px-5 pb-8 pt-[clamp(196px,46vw,238px)]"
    >
      {/* Unified warm ivory damask parchment matching Moments in Time */}
      <DamaskParchmentBg
        position="center"
        opacity={0.95}
        withTopFade
        withBottomFade
      />

      {/* Matching hand-painted watercolor floral arch (pure white -> seamless multiply) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[2] select-none"
      >
        <div className="relative aspect-[2/3] w-full">
          <Image
            src="/images/theme-welcome-arch.jpg"
            alt="Watercolor floral arch of blush lilies, pale hibiscus, peach orchids, and sage leaves"
            fill
            unoptimized
            sizes="(max-width: 1024px) 100vw, 480px"
            className="object-contain object-top mix-blend-multiply"
          />
        </div>
      </div>

      {/* Matching ambient crimson watercolor rose petals */}
      <RosePetals count={7} />

      {/* Subtle warm gold sparkles twinkling near the upper watercolor arch */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[4] h-[44%]"
      >
        {ARCH_SPARKLES.map((sp, i) => (
          <motion.span
            key={`arch-sp-${i}`}
            style={{
              position: "absolute",
              left: sp.left,
              top: sp.top,
              fontSize: sp.size,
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

      {/* Full Marathi engagement invitation framed cleanly inside the open parchment arch */}
      <motion.div
        variants={stackVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.15 }}
        className="relative z-10 flex w-full max-w-[346px] flex-col items-center text-center"
      >
        {/* 1. Blessing */}
        <motion.p
          variants={itemVariants}
          className="mb-[10px] font-[family-name:var(--font-devanagari-serif)] text-[13.5px] font-semibold leading-[1.45] text-[#8B6834]"
          style={parchmentTextShadow}
        >
          आमच्या येथे श्री चक्रधर स्वामी कृपेने
        </motion.p>

        {/* 2. Groom: चि. अनुज */}
        <motion.h2
          variants={itemVariants}
          className="font-[family-name:var(--font-devanagari-display)] font-normal leading-[1.2] text-[#731924]"
          style={{
            fontSize: "clamp(1.85rem, 5.2vw, 2.25rem)",
            ...parchmentTextShadow,
          }}
        >
          चि. अनुज
        </motion.h2>
        <motion.p
          variants={itemVariants}
          className="mt-[4px] max-w-[310px] font-[family-name:var(--font-devanagari-serif)] text-[13.5px] font-normal leading-[1.58] text-[#352520]"
          style={parchmentTextShadow}
        >
          सौ. सुनंदा व श्री गोपाल देवराम आव्हाड
          <br />
          यांचे चिरंजीव, रा. नाशिक
        </motion.p>

        {/* 3. Shared Golden Lotus Divider */}
        <motion.div variants={itemVariants} className="my-[10px]">
          <LotusDivider width={124} />
        </motion.div>

        {/* 4. Bride: कु. श्वेता */}
        <motion.h2
          variants={itemVariants}
          className="font-[family-name:var(--font-devanagari-display)] font-normal leading-[1.2] text-[#731924]"
          style={{
            fontSize: "clamp(1.85rem, 5.2vw, 2.25rem)",
            ...parchmentTextShadow,
          }}
        >
          कु. श्वेता
        </motion.h2>
        <motion.p
          variants={itemVariants}
          className="mt-[4px] max-w-[310px] font-[family-name:var(--font-devanagari-serif)] text-[13.5px] font-normal leading-[1.58] text-[#352520]"
          style={parchmentTextShadow}
        >
          सौ. शुभांगी व श्री अनिल विठ्ठल सांगळे
          <br />
          यांची सुकन्या, रा. मनमाड
        </motion.p>

        {/* 5. Ceremony heading */}
        <motion.h3
          variants={itemVariants}
          className="mt-[16px] font-[family-name:var(--font-devanagari-display)] text-[1.45rem] font-normal leading-[1.28] text-[#731924]"
          style={parchmentTextShadow}
        >
          यांचा साखरपुडा समारंभ
        </motion.h3>

        {/* 6. Auspicious Date & Time */}
        <motion.div
          variants={itemVariants}
          className="mt-[10px] w-full max-w-[318px] rounded-[14px] border border-[#C5A059]/45 bg-[#FAF6EF]/88 px-4 py-2.5 shadow-[0_8px_22px_rgba(115,25,36,0.08)]"
        >
          <p className="font-[family-name:var(--font-devanagari-serif)] text-[14px] font-semibold leading-[1.45] text-[#731924]">
            शुक्रवार दि. ०१/०१/२०२७ रोजी दु. ११:०० वा.
          </p>
        </motion.div>

        {/* 7. Warm invitation message */}
        <motion.p
          variants={itemVariants}
          className="mx-auto mt-[12px] max-w-[304px] text-center font-[family-name:var(--font-devanagari-serif)] text-[13.8px] font-normal leading-[1.6] text-[#352520]"
          style={parchmentTextShadow}
        >
          या शुभमुहूर्तावर करण्याचे योजिले आहे,
          <br />
          तरी आपली उपस्थिती प्रार्थनीय आहे.
        </motion.p>

        {/* 8. Shared Golden Diamond Divider */}
        <motion.div variants={itemVariants} className="my-[10px]">
          <DiamondDivider width={148} />
        </motion.div>

        {/* 9. Hosts (निमंत्रक) */}
        <motion.div variants={itemVariants} style={parchmentTextShadow}>
          <p className="font-[family-name:var(--font-devanagari-serif)] text-[12px] font-semibold leading-[1.4] text-[#8B6834]">
            निमंत्रक:
          </p>
          <p className="mt-[2px] font-[family-name:var(--font-devanagari-serif)] text-[15px] font-semibold leading-[1.4] text-[#731924]">
            समस्त आव्हाड परिवार
          </p>
        </motion.div>
      </motion.div>

      {/* Ceremonial brass kalash softened to sit harmoniously on the ivory damask parchment */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mt-6 flex w-[172px] flex-col items-center justify-center"
      >
        <Image
          src="/images/welcome-kalash.png"
          alt="Traditional South Indian brass kalash with flowers, coconut, bananas, and gold-bordered cloth"
          width={360}
          height={360}
          unoptimized
          className="h-auto w-full select-none object-contain drop-shadow-[0_12px_20px_rgba(115,25,36,0.14)]"
          style={{ filter: "sepia(0.06) saturate(0.88) brightness(1.02)" }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none -mt-2 h-[14px] w-[140px] rounded-full"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(139, 104, 52, 0.16) 0%, transparent 74%)",
          }}
        />
      </motion.div>
    </section>
  );
}
