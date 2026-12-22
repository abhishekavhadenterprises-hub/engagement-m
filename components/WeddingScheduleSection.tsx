"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface ScheduleEvent {
  time: string;
  title: string;
  date: string;
  description: string;
}

const EVENTS: ScheduleEvent[] = [
  {
    time: "10:00 AM",
    title: "WELCOME & TILAK",
    date: "1 JANUARY 2027",
    description:
      "Warm welcome of families with traditional tilak, rose petals, and blessings.",
  },
  {
    time: "11:00 AM",
    title: "RING CEREMONY",
    date: "1 JANUARY 2027",
    description:
      "The auspicious exchange of rings, promises, and joyous celebration together.",
  },
  {
    time: "01:30 PM",
    title: "FEAST & BLESSINGS",
    date: "1 JANUARY 2027",
    description:
      "An afternoon of celebration with loved ones, traditional feast, and music.",
  },
];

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

interface WeddingScheduleSectionProps {
  curveContainerRef?: React.Ref<HTMLDivElement>;
}

/**
 * Phase 6: "TIMELINE OF EVENTS" / "Wedding Schedule" (#schedule)
 * Uses a clean, watermark-free watercolor botanical S-curve floral vine cutout
 * (ivory plumeria, champagne roses, blush lilies, celadon blossoms & sage leaves)
 * curving naturally between the alternating left/right event rows.
 */
export function WeddingScheduleSection({
  curveContainerRef,
}: WeddingScheduleSectionProps = {}) {
  const rowHeight = 155;
  const totalHeight = Math.max(390, EVENTS.length * rowHeight);

  return (
    <section
      id="schedule"
      aria-label="Engagement Schedule - Southern Serenade"
      className="relative box-border flex min-h-[100svh] w-full flex-col items-center overflow-hidden bg-[#F8F3EA] px-[16px] pb-[84px] pt-[70px]"
    >
      {/* Shared warm ivory parchment with top & bottom damask crests */}
      <Image
        src="/images/moments-bg.jpg"
        alt=""
        aria-hidden="true"
        fill
        unoptimized
        sizes="(max-width: 1024px) 100vw, 480px"
        className="pointer-events-none z-0 object-cover object-center"
      />

      {/* Section header */}
      <motion.div
        variants={headerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.15 }}
        className="relative z-10 mb-[30px] text-center"
      >
        <motion.p
          variants={itemVariants}
          className="mb-[5px] font-[family-name:var(--font-cinzel)] text-[11.5px] font-bold leading-[1.5] tracking-[0.28em] text-[#8B6834] uppercase"
        >
          TIMELINE OF EVENTS
        </motion.p>

        <motion.h2
          variants={itemVariants}
          className="mb-[6px] font-[family-name:var(--font-cinzel)] text-[2.05rem] font-normal leading-[1.5] tracking-[0.04em] text-[#731924] uppercase"
        >
          Engagement Schedule
        </motion.h2>

        <motion.div variants={itemVariants}>
          <LotusDivider width={140} />
        </motion.div>
      </motion.div>

      {/* S-Curve Timeline Container */}
      <div
        ref={curveContainerRef}
        className="relative z-10 mx-auto w-full max-w-[430px]"
        style={{ minHeight: totalHeight }}
      >
        {/* Center watercolor botanical floral S-curve veil cutout — always visible */}
        <motion.div
          aria-hidden="true"
          animate={{ rotate: [-0.9, 0.9, -0.9] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "50% 4%" }}
          className="pointer-events-none absolute left-1/2 top-[-24px] z-[2] h-[calc(100%+48px)] w-[216px] -translate-x-1/2 select-none"
        >
          <Image
            src="/images/schedule-floral-veil.png"
            alt="Watercolor S-curve floral vine with ivory plumeria, blush lilies, and sage leaves"
            fill
            unoptimized
            priority
            sizes="216px"
            className="object-contain object-center drop-shadow-[0_6px_14px_rgba(70,50,24,0.16)]"
          />
        </motion.div>

        {/* Alternating left/right event rows */}
        <div className="relative z-10 flex w-full flex-col">
          {EVENTS.map((ev, index) => {
            const isLeft = index % 2 === 0;

            return (
              <motion.div
                key={ev.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{
                  duration: 1.8,
                  delay: index * 0.1,
                  ease: [0.22, 1, 0.36, 1] as const,
                }}
                className="relative box-border flex min-h-[155px] w-full items-center"
                style={{
                  justifyContent: isLeft ? "flex-start" : "flex-end",
                  paddingLeft: isLeft ? 6 : 0,
                  paddingRight: isLeft ? 0 : 6,
                }}
              >
                <div className="flex w-[152px] select-none flex-col items-center text-center">
                  {/* Continuously floating & swaying circular lotus badge */}
                  <motion.div
                    animate={{
                      y: [0, -4, 0],
                      rotate: isLeft ? [-2, 2, -2] : [2, -2, 2],
                    }}
                    transition={{
                      duration: 3.2 + (index % 3) * 0.4,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: index * 0.3,
                    }}
                    className="mb-[7px] flex h-[46px] w-[46px] cursor-pointer items-center justify-center rounded-full bg-[#FAF6EF]"
                    style={{
                      border: "1.2px solid rgba(197, 160, 89, 0.45)",
                      boxShadow: "0 4px 12px rgba(115, 25, 36, 0.12)",
                    }}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="24"
                      height="24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M12 21 C12 21 6 15 4 10 C7 12 9.5 13 12 13 C14.5 13 17 12 20 10 C18 15 12 21 12 21Z"
                        fill="#731924"
                        opacity="0.85"
                      />
                      <circle cx="12" cy="7" r="2.2" fill="#8B6834" />
                    </svg>
                  </motion.div>

                  {/* Time */}
                  <div className="mb-[4px] font-[family-name:var(--font-cinzel)] text-[15.5px] font-bold leading-none tracking-[0.06em] text-[#731924]">
                    {ev.time}
                  </div>

                  {/* Title */}
                  <h4 className="mb-[3px] font-[family-name:var(--font-cinzel)] text-[13.5px] font-semibold leading-[1.25] tracking-[0.12em] text-[#8B6834] uppercase">
                    {ev.title}
                  </h4>

                  {/* Date */}
                  <span className="font-[family-name:var(--font-cinzel)] text-[11px] font-bold leading-[1.5] tracking-[0.14em] text-[#731924] opacity-88 uppercase">
                    {ev.date}
                  </span>

                  {/* Description */}
                  <p className="mt-[6px] font-[family-name:var(--font-cormorant)] text-[13px] italic font-normal leading-[1.35] text-[#352520] opacity-90">
                    {ev.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
