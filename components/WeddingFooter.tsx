"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const footerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.05,
    },
  },
};

const footerItem = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

function BotanicalSprig({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 90 50"
      width="78"
      height="44"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute bottom-[12px] z-[2] opacity-40"
      style={{
        left: flip ? undefined : 10,
        right: flip ? 10 : undefined,
        transform: flip ? "scaleX(-1)" : undefined,
      }}
    >
      <path
        d="M10 42 Q35 28 80 10"
        stroke="#2B3B25"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M22 36 Q18 22 32 20 Q28 34 22 36Z"
        fill="#2B3B25"
        opacity="0.6"
      />
      <path
        d="M38 28 Q36 14 50 13 Q46 27 38 28Z"
        fill="#2B3B25"
        opacity="0.5"
      />
      <path
        d="M54 20 Q54 6 68 6 Q63 19 54 20Z"
        fill="#2B3B25"
        opacity="0.4"
      />
      <circle cx="18" cy="38" r="2.2" fill="#2B3B25" opacity="0.35" />
      <circle cx="70" cy="9" r="2" fill="#2B3B25" opacity="0.3" />
    </svg>
  );
}

/**
 * Phase 8B: Full-width hanging pink blossom & glowing lantern footer.
 * - Garland stretches edge-to-edge (left to right) with natural breeze sway & lantern glow.
 * - Keeps the exact compact footer height with crisp, unobstructed text readability
 *   over a warm luxury sunlit ivory-blush gradient backdrop.
 */
export function WeddingFooter() {
  return (
    <footer
      aria-label="Invitation Footer"
      className="relative flex min-h-[390px] w-full flex-col justify-end overflow-hidden border-t border-[#C5A059]/35 px-[20px] pb-[calc(14px+env(safe-area-inset-bottom,0px))] pt-[148px] text-center sm:min-h-[450px] sm:pb-[22px] sm:pt-[175px]"
      style={{
        backgroundColor: "#FCF6EE",
        backgroundImage: `
          url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 30 Q15 15, 30 30 T59 30' stroke='rgba(43, 59, 37, 0.045)' stroke-width='1' fill='none' stroke-linecap='round'/%3E%3Cpath d='M30 1 Q45 15, 30 30 T30 59' stroke='rgba(43, 59, 37, 0.025)' stroke-width='1' fill='none' stroke-linecap='round'/%3E%3Ccircle cx='15' cy='15' r='1.5' fill='rgba(197, 160, 89, 0.14)'/%3E%3Ccircle cx='45' cy='15' r='1.5' fill='rgba(197, 160, 89, 0.14)'/%3E%3Ccircle cx='15' cy='45' r='1.5' fill='rgba(197, 160, 89, 0.14)'/%3E%3Ccircle cx='45' cy='45' r='1.5' fill='rgba(197, 160, 89, 0.14)'/%3E%3Ccircle cx='30' cy='30' r='2' fill='rgba(197, 160, 89, 0.10)'/%3E%3C/svg%3E"),
          linear-gradient(180deg, #FDF6EE 0%, #FAF0E4 55%, #F4E4D4 100%)
        `,
        backgroundSize: "60px 60px, 100% 100%",
      }}
    >
      {/* Subtle sunlit warm blush ambient bloom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 85% 65% at 50% 18%, rgba(255, 224, 214, 0.45) 0%, transparent 72%)",
        }}
      />

      {/* Full unclipped edge-to-edge hanging floral & glowing lantern garland (native 1:1 ratio) */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, y: -8 }}
        whileInView={{ opacity: 0.94, y: 0 }}
        viewport={{ once: false, amount: 0.12 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute left-[-6%] top-[-10px] z-[1] w-[112%] select-none sm:top-[-14px]"
      >
        <motion.div
          animate={{
            rotate: [-1.2, 1.2, -1.2],
            x: [-2.5, 2.5, -2.5],
          }}
          transition={{ duration: 6.4, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "top center" }}
          className="relative aspect-square w-full"
        >
          <Image
            src="/images/footer-lantern-garland.jpg"
            alt="Full-width watercolor hanging pink flowers and glowing lanterns"
            fill
            unoptimized
            sizes="(max-width: 1024px) 115vw, 540px"
            className="object-contain object-top mix-blend-multiply"
            style={{ filter: "contrast(1.06) saturate(1.12)" }}
          />

          {/* Flickering warm candlelight inside left lantern */}
          <motion.span
            animate={{
              opacity: [0.38, 0.92, 0.46, 0.84, 0.38],
              scale: [0.9, 1.22, 0.96, 1.15, 0.9],
            }}
            transition={{ duration: 3.1, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-[48.6%] top-[59%] h-[42px] w-[42px] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(255,222,140,0.78) 0%, rgba(244,170,118,0.28) 52%, transparent 74%)",
            }}
          />

          {/* Flickering warm candlelight inside right lantern */}
          <motion.span
            animate={{
              opacity: [0.42, 0.95, 0.4, 0.88, 0.42],
              scale: [0.94, 1.25, 0.95, 1.16, 0.94],
            }}
            transition={{
              duration: 3.7,
              delay: 0.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute left-[59.6%] top-[74.5%] h-[50px] w-[50px] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(255,226,152,0.82) 0%, rgba(244,162,190,0.28) 52%, transparent 74%)",
            }}
          />
        </motion.div>
      </motion.div>

      {/* Delicate floating gold stardust sparkles near blossoms */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] overflow-hidden"
      >
        {[
          { left: "12%", top: "24%", delay: 0.2, duration: 2.8 },
          { left: "86%", top: "28%", delay: 0.9, duration: 3.2 },
          { left: "26%", top: "56%", delay: 1.4, duration: 2.9 },
          { left: "78%", top: "62%", delay: 0.5, duration: 3.4 },
        ].map((sp, i) => (
          <motion.span
            key={i}
            style={{
              position: "absolute",
              left: sp.left,
              top: sp.top,
              fontSize: 9,
              color: "#D9AE57",
              textShadow: "0 0 8px rgba(235, 196, 114, 0.95)",
              lineHeight: 1,
            }}
            animate={{
              opacity: [0.15, 0.95, 0.15],
              scale: [0.65, 1.25, 0.65],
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

      {/* Corner botanical sprig ornaments */}
      <BotanicalSprig />
      <BotanicalSprig flip />

      {/* Airy translucent glass veil — keeps full lantern/garland visible behind crisp text */}
      <motion.div
        variants={footerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.2 }}
        className="relative z-10 mx-auto flex max-w-[320px] flex-col items-center rounded-[24px] px-5 py-3.5"
        style={{
          background:
            "radial-gradient(ellipse 92% 88% at 50% 50%, rgba(253, 249, 243, 0.36) 0%, rgba(253, 249, 243, 0.18) 58%, rgba(253, 249, 243, 0) 100%)",
          backdropFilter: "blur(1px)",
          WebkitBackdropFilter: "blur(1px)",
        }}
      >
        {/* 1. Two-Line Engagement & Blessings Tagline */}
        <motion.p
          variants={footerItem}
          className="mb-[14px] max-w-[260px] font-[family-name:var(--font-montserrat)] font-medium leading-[1.58] text-[#2B3B25]/90"
          style={{
            fontSize: "clamp(9.5px, 2.7vw, 11.5px)",
            textShadow:
              "0 1px 10px rgba(253, 249, 243, 0.92), 0 0 4px rgba(253, 249, 243, 0.85)",
          }}
        >
          Celebrating Two Hearts Beginning Forever.
          <br />
          Shower Us With Your Love &amp; Blessings.
        </motion.p>

        {/* 2. Eyebrow */}
        <motion.p
          variants={footerItem}
          className="mb-[4px] font-[family-name:var(--font-montserrat)] font-semibold tracking-[0.22em] text-[#2B3B25]/90 uppercase"
          style={{
            fontSize: "clamp(9px, 2.5vw, 10.5px)",
            textShadow:
              "0 1px 10px rgba(253, 249, 243, 0.92), 0 0 4px rgba(253, 249, 243, 0.85)",
          }}
        >
          CRAFTED BY
        </motion.p>

        {/* 3. Brand Lockup */}
        <motion.a
          variants={footerItem}
          href="#hero"
          className="flex flex-row items-center justify-center no-underline"
        >
          <span
            className="font-[family-name:var(--font-script)] font-normal leading-none tracking-[0.02em] text-[#1E2B18]"
            style={{
              fontSize: "clamp(30px, 8.2vw, 35px)",
              textShadow:
                "0 1px 12px rgba(253, 249, 243, 0.95), 0 0 6px rgba(253, 249, 243, 0.85)",
            }}
          >
            Avhad Enterprises
          </span>
        </motion.a>
      </motion.div>
    </footer>
  );
}
