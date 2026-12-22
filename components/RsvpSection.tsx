"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarPlus, PenLine } from "lucide-react";

/**
 * Deterministic short keepsake code derived from the guest's name.
 */
function buildKeepsakeCode(name: string): string {
  const clean = name.trim().toUpperCase();
  let hash = 0;
  for (let i = 0; i < clean.length; i++) {
    hash = (hash * 31 + clean.charCodeAt(i)) % 999;
  }
  const suffix = String(hash + 17).slice(-3).padStart(3, "0");
  return `SS · 0101 · ${suffix}`;
}

/**
 * Generates and downloads a real `.ics` calendar invite for the engagement ceremony.
 */
function downloadEngagementCalendar(guestName: string) {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Southern Serenade//Engagement Invitation//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    "UID:southern-serenade-20270101@engagement.local",
    "DTSTAMP:20261222T000000Z",
    "DTSTART:20270101T053000Z",
    "DTEND:20270101T093000Z",
    "SUMMARY:Engagement Ceremony — Abhishek & Anaya",
    "LOCATION:Sri Narayana Vanam Mahal, Financial District, Gachibowli, Hyderabad, Telangana",
    `DESCRIPTION:Reserved for ${guestName}. We look forward to celebrating our engagement with you.`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "abhishek-anaya-engagement.ics";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Delicate embossed baroque gold crest accent echoing the Pinterest pin's
 * top & bottom inner filigree borders.
 */
function FiligreeCrest({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 24"
      fill="none"
      className="mx-auto h-[18px] w-[148px] select-none opacity-85"
      style={{ transform: flip ? "scaleY(-1)" : undefined }}
    >
      <path
        d="M8 14 Q42 14, 62 7 Q78 2, 90 12 Q102 2, 118 7 Q138 14, 172 14"
        stroke="#C5A059"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M44 18 Q68 18, 90 6 Q112 18, 136 18"
        stroke="#D7AE63"
        strokeWidth="0.7"
        strokeOpacity="0.65"
      />
      <path
        d="M90 2 C93 6, 94 10, 90 15 C86 10, 87 6, 90 2 Z"
        fill="#D7AE63"
      />
      <circle cx="90" cy="18" r="1.8" fill="#C5A059" />
      <circle cx="62" cy="11" r="1.2" fill="#E3B96A" />
      <circle cx="118" cy="11" r="1.2" fill="#E3B96A" />
    </svg>
  );
}

/**
 * Photorealistic warm sunlit white dove continuously flying and flapping
 * strictly inside the full-width pearl & diamond wedding rings banner area
 * (never leaving this section of the RSVP card).
 */
function DoveLandingOnRings({ isOpen }: { isOpen: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative -mx-5 mb-2 w-[calc(100%+40px)] select-none overflow-hidden sm:-mx-7 sm:w-[calc(100%+56px)]"
      style={{ aspectRatio: "736 / 470" }}
    >
      {/* 1. Base layer: FULL-WIDTH pearl & diamond golden wedding rings (flush to top, trims only the 22px empty PNG margin) */}
      <motion.div
        initial={{ opacity: 0, y: 10, scale: 0.98 }}
        animate={
          isOpen
            ? { opacity: 1, y: 0, scale: 1 }
            : { opacity: 0, y: 10, scale: 0.98 }
        }
        transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="absolute bottom-0 left-0 right-0 z-[2]"
        style={{ aspectRatio: "736 / 594" }}
      >
        <Image
          src="/images/rsvp-rings-pearl.png"
          alt="Gold diamond and pearl wedding rings with white lilies and pearls"
          fill
          unoptimized
          sizes="(max-width: 640px) 100vw, 480px"
          className="object-contain object-bottom mix-blend-multiply"
          style={{
            filter: "contrast(1.03) saturate(1.04)",
          }}
        />
      </motion.div>

      {/* 2. Soft moving shadow tracking beneath the flying dove across the rings */}
      <motion.div
        initial={{ opacity: 0, left: "8%", top: "48%" }}
        animate={
          isOpen
            ? {
                left: ["2%", "26%", "52%", "76%", "96%"],
                top: ["44%", "50%", "52%", "48%", "44%"],
                opacity: [0, 0.22, 0.32, 0.22, 0],
                scale: [0.85, 1.05, 1.15, 1.0, 0.85],
              }
            : { opacity: 0 }
        }
        transition={{
          duration: 6.4,
          delay: 0.35,
          repeat: Infinity,
          ease: "easeInOut",
          times: [0, 0.25, 0.5, 0.78, 1],
        }}
        className="absolute z-[3] h-[14px] w-[48px] -translate-x-1/2 rounded-full blur-[5px]"
        style={{
          background:
            "radial-gradient(ellipse, rgba(64,34,12,0.44) 0%, rgba(64,34,12,0.12) 58%, transparent 80%)",
        }}
      />

      {/* 3. Photorealistic sunlit white dove flying smoothly inside this banner only */}
      <motion.div
        initial={{ left: "-24%", top: "6%", opacity: 0, rotate: -10, scale: 0.88 }}
        animate={
          isOpen
            ? {
                left: ["-24%", "10%", "34%", "60%", "96%"],
                top: ["6%", "12%", "6%", "11%", "4%"],
                rotate: [-10, -4, 2, -3, -8],
                scale: [0.84, 0.96, 1.0, 0.94, 0.84],
                opacity: [0, 1, 1, 1, 0],
              }
            : { left: "-24%", top: "6%", opacity: 0 }
        }
        transition={{
          duration: 6.4,
          delay: 0.35,
          repeat: Infinity,
          ease: "easeInOut",
          times: [0, 0.22, 0.5, 0.78, 1],
        }}
        className="absolute z-[4] w-[36%]"
        style={{
          aspectRatio: "630 / 660",
          filter:
            "brightness(1.02) contrast(1.04) sepia(0.06) saturate(1.08) drop-shadow(0 6px 12px rgba(72,40,20,0.18))",
        }}
      >
        {/* Gentle aerodynamic lift/bob synced to rhythmic wingbeats */}
        <motion.div
          animate={
            isOpen
              ? {
                  y: [0, -5, 1, -4, 0],
                  rotate: [0, -1.8, 1.2, -1.5, 0],
                }
              : { y: 0, rotate: 0 }
          }
          transition={{
            duration: 1.0,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="relative h-full w-full"
        >
          {/* Rear Right Wing (z-1): steady rhythmic flight flap behind shoulder */}
          <motion.div
            className="absolute inset-0 z-[1] will-change-transform"
            style={{ transformOrigin: "67% 41%" }}
            animate={
              isOpen
                ? {
                    rotate: [-6, -24, 10, -6],
                    scaleY: [1, 0.56, 1.06, 1],
                    skewX: [0, 5, -3, 0],
                  }
                : { rotate: 0, scaleY: 1, skewX: 0 }
            }
            transition={{
              duration: 1.0,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Image
              src="/images/rsvp-real-dove-wing-right.png"
              alt=""
              fill
              unoptimized
              sizes="180px"
              className="object-contain object-top"
            />
          </motion.div>

          {/* Photorealistic Dove Body, Head, Tail & Claws (z-2) */}
          <div className="absolute inset-0 z-[2]">
            <Image
              src="/images/rsvp-real-dove-body.png"
              alt="Sunlit white dove flying smoothly over diamond and pearl wedding rings"
              fill
              unoptimized
              sizes="180px"
              className="object-contain object-top"
            />
          </div>

          {/* Front Left Wing (z-3): powerful steady foreground wingbeat */}
          <motion.div
            className="absolute inset-0 z-[3] will-change-transform"
            style={{ transformOrigin: "54% 48%" }}
            animate={
              isOpen
                ? {
                    rotate: [4, 26, -10, 4],
                    scaleY: [1, 0.44, 1.08, 1],
                    skewX: [0, -6, 3, 0],
                  }
                : { rotate: 0, scaleY: 1, skewX: 0 }
            }
            transition={{
              duration: 1.0,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Image
              src="/images/rsvp-real-dove-wing-left.png"
              alt=""
              fill
              unoptimized
              sizes="180px"
              className="object-contain object-top"
            />
          </motion.div>

          {/* Delicate warm golden sunlight motes trailing the wings */}
          {isOpen &&
            [
              { left: "22%", top: "24%", delay: 0.2, size: 7 },
              { left: "44%", top: "36%", delay: 0.7, size: 6 },
              { left: "72%", top: "22%", delay: 1.2, size: 7 },
            ].map((sp, i) => (
              <motion.span
                key={i}
                style={{
                  position: "absolute",
                  left: sp.left,
                  top: sp.top,
                  zIndex: 5,
                  fontSize: sp.size,
                  color: "#F3DCA2",
                  textShadow: "0 0 8px rgba(215, 174, 99, 0.9)",
                }}
                animate={{
                  opacity: [0, 0.85, 0],
                  scale: [0.5, 1.2, 0.6],
                  y: [0, -6, -11],
                }}
                transition={{
                  duration: 1.8,
                  delay: sp.delay,
                  repeat: Infinity,
                  repeatDelay: 0.5,
                  ease: "easeOut",
                }}
              >
                ✦
              </motion.span>
            ))}
        </motion.div>
      </motion.div>
    </div>
  );
}

/**
 * Tiny antique brass corner bracket accent for the letterpress confirmation card.
 */
function CornerBracket({ position }: { position: "tl" | "tr" | "bl" | "br" }) {
  const classes = {
    tl: "top-2.5 left-2.5 border-t border-l",
    tr: "top-2.5 right-2.5 border-t border-r",
    bl: "bottom-2.5 left-2.5 border-b border-l",
    br: "bottom-2.5 right-2.5 border-b border-r",
  }[position];

  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute h-3.5 w-3.5 border-[#C5A059]/75 ${classes}`}
    />
  );
}

/**
 * Handcrafted scalloped crimson wax seal stamp with animated gold lotus/check mark.
 */
function WaxSealStamp({ isAttending }: { isAttending: boolean }) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scale: 1.45, opacity: 0, rotate: -14 }}
      animate={{ scale: 1, opacity: 1, rotate: -4 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto flex h-[76px] w-[76px] items-center justify-center"
    >
      {[
        { x: -34, y: -14, s: 4, d: 0.25 },
        { x: 36, y: -18, s: 3, d: 0.32 },
        { x: -28, y: 24, s: 3, d: 0.38 },
        { x: 30, y: 20, s: 4, d: 0.3 },
      ].map((dot, idx) => (
        <motion.span
          key={idx}
          initial={{ scale: 0, opacity: 0, x: 0, y: 0 }}
          animate={{ scale: [0, 1, 0.7], opacity: [0, 0.9, 0.35], x: dot.x, y: dot.y }}
          transition={{ duration: 1.1, delay: dot.d, ease: "easeOut" }}
          className="pointer-events-none absolute rounded-full bg-[#C5A059]"
          style={{ width: dot.s, height: dot.s }}
        />
      ))}

      <svg
        viewBox="0 0 96 96"
        className="h-full w-full drop-shadow-[0_10px_20px_rgba(74,13,21,0.34)]"
        fill="none"
      >
        <defs>
          <radialGradient id="rsvpWaxOuter" cx="34%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#9B2A38" />
            <stop offset="52%" stopColor="#731924" />
            <stop offset="100%" stopColor="#460C14" />
          </radialGradient>
          <radialGradient id="rsvpWaxInner" cx="62%" cy="68%" r="72%">
            <stop offset="0%" stopColor="#85202D" />
            <stop offset="100%" stopColor="#521019" />
          </radialGradient>
        </defs>

        <path
          d="M48 4 C57 2, 66 7, 73 13 C81 18, 88 26, 90 36 C93 45, 91 55, 87 64 C83 73, 76 81, 67 86 C58 91, 47 93, 37 90 C28 88, 18 82, 12 73 C7 65, 4 55, 5 45 C6 35, 10 25, 18 17 C26 10, 37 6, 48 4 Z"
          fill="url(#rsvpWaxOuter)"
        />
        <circle
          cx="48"
          cy="48"
          r="33"
          fill="url(#rsvpWaxInner)"
          stroke="#C5A059"
          strokeWidth="1.2"
          strokeOpacity="0.82"
        />
        <circle
          cx="48"
          cy="48"
          r="28.5"
          stroke="#E5C882"
          strokeWidth="0.65"
          strokeDasharray="2 3"
          strokeOpacity="0.65"
        />
        <path
          d="M22 36 C25 22, 39 14, 54 15"
          stroke="rgba(255,244,228,0.28)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {isAttending ? (
          <g>
            <motion.path
              d="M48 28 C51 34, 52 40, 48 45 C44 40, 45 34, 48 28 Z"
              fill="#E5C882"
              fillOpacity="0.92"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, delay: 0.25 }}
              style={{ transformOrigin: "48px 36px" }}
            />
            <motion.path
              d="M46 44 C40 41, 35 37, 34 31 C40 33, 44 38, 46 44 Z"
              fill="#C5A059"
              fillOpacity="0.85"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.32 }}
            />
            <motion.path
              d="M50 44 C56 41, 61 37, 62 31 C56 33, 52 38, 50 44 Z"
              fill="#C5A059"
              fillOpacity="0.85"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.32 }}
            />
            <motion.path
              d="M36 55 L44.5 63 L61 48"
              stroke="#F7E6BC"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.42, ease: "easeOut" }}
            />
          </g>
        ) : (
          <g>
            <motion.path
              d="M48 30 C52 39, 53 49, 48 58 C43 49, 44 39, 48 30 Z"
              fill="#E5C882"
              fillOpacity="0.9"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.28 }}
            />
            <motion.path
              d="M46.5 58 C38 54, 32 47, 31 38 C39 41, 44 48, 46.5 58 Z"
              fill="#C5A059"
              fillOpacity="0.82"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.36 }}
            />
            <motion.path
              d="M49.5 58 C58 54, 64 47, 65 38 C57 41, 52 48, 49.5 58 Z"
              fill="#C5A059"
              fillOpacity="0.82"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.36 }}
            />
            <circle cx="48" cy="64" r="2" fill="#E5C882" />
          </g>
        )}
      </svg>
    </motion.div>
  );
}

/**
 * Interactive 3D Swan-Wing Gatefold Cutout matching the Pinterest pin
 * (`https://pin.it/7n8iXMPJc`) — embossed ivory swans kissing in a heart,
 * blush roses, pearls, gold filigree medallion & dangling pearl drop.
 * Clicking the medallion triggers a luminous champagne unlock flare and parts
 * the twin swan wings smoothly outward to reveal the RSVP card inside.
 */
const GATE_SPARKLES = [
  { left: "18%", top: "18%", size: 10, delay: 0.2, duration: 3.1 },
  { left: "81%", top: "22%", size: 11, delay: 0.8, duration: 2.8 },
  { left: "26%", top: "41%", size: 9, delay: 1.4, duration: 3.4 },
  { left: "74%", top: "39%", size: 10, delay: 0.5, duration: 2.9 },
  { left: "14%", top: "73%", size: 9, delay: 1.7, duration: 3.2 },
  { left: "85%", top: "76%", size: 11, delay: 1.0, duration: 2.7 },
  { left: "49%", top: "25%", size: 12, delay: 0.3, duration: 3.5 },
];

export function RsvpSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isGateOpen, setIsGateOpen] = useState(false);
  const [showFlare, setShowFlare] = useState(false);
  const [guestName, setGuestName] = useState("");
  const [attendance, setAttendance] = useState<"yes" | "no">("yes");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const keepsakeCode = useMemo(
    () => buildKeepsakeCode(guestName || "GUEST"),
    [guestName]
  );

  const handleOpenGate = useCallback(() => {
    setIsGateOpen((prev) => {
      if (prev) return prev;
      setShowFlare(true);
      window.setTimeout(() => {
        setShowFlare(false);
      }, 1200);
      return true;
    });
  }, []);

  // Automatically slide the swan-wing gatefold open every time the user scrolls into #rsvp,
  // and reset silently when scrolling away so it smoothly opens again on every visit.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    let openTimer: number | null = null;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (entry.isIntersecting) {
          if (openTimer !== null) window.clearTimeout(openTimer);
          openTimer = window.setTimeout(() => {
            handleOpenGate();
          }, 650);
        } else {
          if (openTimer !== null) {
            window.clearTimeout(openTimer);
            openTimer = null;
          }
          setIsGateOpen(false);
          setShowFlare(false);
        }
      },
      { threshold: 0.28 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (openTimer !== null) {
        window.clearTimeout(openTimer);
      }
    };
  }, [handleOpenGate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = guestName.trim();
    if (!trimmed) {
      setError("Please enter your full name.");
      return;
    }
    setError("");
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 400);
  };

  return (
    <div className="relative w-full overflow-hidden bg-[#ECD7D2]">
      {/* Soft blush cardstock backdrop echoing the opened Pinterest frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 90% 70% at 50% 42%, #F6E9E5 0%, #EBCFC9 60%, #DFBAB4 100%)",
        }}
      />

      {/* Ambient twinkling champagne dust sparkles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] overflow-hidden"
      >
        {GATE_SPARKLES.map((s, i) => (
          <motion.span
            key={i}
            style={{
              position: "absolute",
              left: s.left,
              top: s.top,
              fontSize: s.size,
              color: "#FFF4D9",
              textShadow: "0 0 10px rgba(235, 196, 114, 0.9)",
              lineHeight: 1,
            }}
            animate={{
              opacity: [0.15, 0.95, 0.15],
              scale: [0.7, 1.25, 0.7],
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

      <section
        ref={sectionRef}
        id="rsvp"
        aria-label="RSVP - Southern Serenade"
        className="relative z-10 flex min-h-[100svh] w-full select-none flex-col items-center justify-center overflow-hidden px-3 py-5 sm:px-5 sm:py-6"
      >
        {/* 3D Perspective Stage holding both the inner RSVP card and the parting swan gatefold */}
        <div
          className="relative mx-auto w-full max-w-[440px]"
          style={{ perspective: "1300px" }}
        >
          {/* Inner Blush & Ivory RSVP Card (clean full view once swan doors disappear) */}
          <motion.div
            animate={{
              opacity: isGateOpen ? 1 : 0.15,
              scale: isGateOpen ? 1 : 0.97,
            }}
            transition={{
              duration: isGateOpen ? 1.8 : 0.6,
              delay: isGateOpen ? 0.35 : 0,
              ease: [0.42, 0, 0.28, 1],
            }}
            className="relative z-20 overflow-hidden rounded-[28px] border border-[#C5A059]/65 bg-[#FCF5F1] px-5 pb-5 pt-0 shadow-[0_22px_54px_rgba(115,25,36,0.16)] sm:px-7 sm:pb-6 sm:pt-0"
          >
            {/* Inner gilded hairline frame + corner pearl beads echoing Stage 5 */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2.5 z-[25] rounded-[22px] border border-[#D7AE63]/45"
            />
            {[
              "top-2 left-2",
              "top-2 right-2",
              "bottom-2 left-2",
              "bottom-2 right-2",
            ].map((pos) => (
              <span
                key={pos}
                aria-hidden="true"
                className={`pointer-events-none absolute z-[25] ${pos} h-2 w-2 rounded-full border border-[#C5A059]/70 bg-[#FFF9F2] shadow-sm`}
              />
            ))}

            {/* Animated Dove Flying In over Full-Bleed Golden Rings */}
            <div className="relative z-10">
              <DoveLandingOnRings isOpen={isGateOpen} />
            </div>

            {/* Top Filigree Crest */}
            <div className="relative z-10 mb-1">
              <FiligreeCrest />
            </div>

            {/* Header Block */}
            <div className="relative z-10 mb-3.5 text-center">
              <p className="mb-1 font-[family-name:var(--font-cinzel)] text-[10px] font-bold tracking-[0.26em] text-[#8B6834] uppercase">
                SAVE THE DATE
              </p>

              <h2 className="mb-1 font-[family-name:var(--font-cinzel)] text-[19px] font-bold leading-snug tracking-wider text-[#731924] uppercase sm:text-[22px]">
                WE&apos;D LOVE TO CELEBRATE WITH YOU
              </h2>

              <p className="mx-auto mb-2 max-w-xs font-[family-name:var(--font-cormorant)] text-[12.5px] leading-snug text-[#5E4229]/90 sm:max-w-sm">
                Please let us know if you will be able to join our engagement celebration.
              </p>

              <div
                aria-hidden="true"
                className="flex items-center justify-center gap-3 opacity-70"
              >
                <div className="h-[1px] w-12 bg-[#C5A059]/45" />
                <span className="text-xs text-[#731924]">♥</span>
                <div className="h-[1px] w-12 bg-[#C5A059]/45" />
              </div>
            </div>

            <div className="relative z-10">
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-3"
                  >
                    {error && (
                      <div className="rounded-xl border border-rose-200 bg-rose-50 p-2.5 text-center text-xs font-medium text-rose-700">
                        {error}
                      </div>
                    )}

                    {/* Full Name */}
                    <div className="space-y-1">
                      <label
                        htmlFor="rsvp-full-name"
                        className="block font-[family-name:var(--font-cinzel)] text-[10.5px] font-bold tracking-wider text-[#731924] uppercase"
                      >
                        YOUR FULL NAME <span className="text-rose-400">*</span>
                      </label>
                      <input
                        id="rsvp-full-name"
                        type="text"
                        required
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        placeholder="Enter your name"
                        className="w-full rounded-xl border border-[#C5A059]/50 bg-[#FFFDFB] px-3.5 py-2.5 font-[family-name:var(--font-cormorant)] text-sm font-medium text-[#731924] transition-all outline-none placeholder:text-[#731924]/40 focus:border-[#731924]"
                      />
                    </div>

                    {/* Attendance Toggle */}
                    <div className="space-y-1">
                      <p className="block font-[family-name:var(--font-cinzel)] text-[10.5px] font-bold tracking-wider text-[#731924] uppercase">
                        WILL YOU BE ATTENDING?{" "}
                        <span className="text-rose-400">*</span>
                      </p>
                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => setAttendance("yes")}
                          className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-2xl border px-3 py-2.5 font-[family-name:var(--font-cinzel)] text-[10px] font-bold tracking-wider uppercase transition-all sm:text-[10.5px] ${
                            attendance === "yes"
                              ? "border-[#731924] bg-[#731924] text-white"
                              : "border-[#C5A059]/45 bg-[#F5E7E3] text-[#731924]/90 hover:border-[#731924]"
                          }`}
                        >
                          <span aria-hidden="true">✦</span>
                          <span>JOYFULLY ACCEPT</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setAttendance("no")}
                          className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-2xl border px-3 py-2.5 font-[family-name:var(--font-cinzel)] text-[10px] font-bold tracking-wider uppercase transition-all sm:text-[10.5px] ${
                            attendance === "no"
                              ? "border-[#731924] bg-[#731924] text-white"
                              : "border-[#C5A059]/45 bg-[#F5E7E3] text-[#731924]/90 hover:border-[#731924]"
                          }`}
                        >
                          <span aria-hidden="true">—</span>
                          <span>REGRETFULLY DECLINE</span>
                        </button>
                      </div>
                    </div>

                    {/* Optional Wish */}
                    <div className="space-y-1">
                      <label
                        htmlFor="rsvp-note"
                        className="block font-[family-name:var(--font-cinzel)] text-[10.5px] font-bold tracking-wider text-[#731924] uppercase"
                      >
                        LEAVE A WISH OR NOTE (OPTIONAL)
                      </label>
                      <textarea
                        id="rsvp-note"
                        rows={2}
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder="Share a warm wish or blessing..."
                        className="w-full resize-none rounded-2xl border border-[#C5A059]/50 bg-[#FFFDFB] px-3.5 py-2.5 font-[family-name:var(--font-cormorant)] text-sm font-medium text-[#731924] transition-all outline-none placeholder:text-[#731924]/40 focus:border-[#731924]"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={submitting}
                      className={`flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#731924] py-3.5 font-[family-name:var(--font-cinzel)] text-xs font-bold tracking-wider text-[#FDFBF7] uppercase shadow-md transition-all duration-150 hover:scale-[1.01] hover:bg-[#5C131C] active:scale-[0.99] sm:text-sm ${
                        submitting ? "cursor-not-allowed opacity-70" : ""
                      }`}
                    >
                      {submitting ? "SUBMITTING RSVP..." : "SUBMIT RSVP →"}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="relative overflow-hidden rounded-[22px] border border-[#C5A059]/45 bg-[#FDF9F4] px-5 py-6 text-center shadow-[inset_0_0_28px_rgba(197,160,89,0.12)]"
                  >
                    <CornerBracket position="tl" />
                    <CornerBracket position="tr" />
                    <CornerBracket position="bl" />
                    <CornerBracket position="br" />

                    <WaxSealStamp isAttending={attendance === "yes"} />

                    <p className="mt-3.5 font-[family-name:var(--font-cinzel)] text-[10px] font-bold tracking-[0.28em] text-[#8B6834] uppercase">
                      {attendance === "yes"
                        ? "SEALED WITH GRATITUDE"
                        : "RECEIVED WITH WARMTH"}
                    </p>

                    <h3 className="mt-1.5 font-[family-name:var(--font-cormorant)] text-[28px] italic font-semibold leading-tight text-[#731924]">
                      {attendance === "yes"
                        ? "Your Seat is Reserved"
                        : "Warmly Remembered"}
                    </h3>

                    <p className="mx-auto mt-1.5 max-w-[290px] font-[family-name:var(--font-cormorant)] text-[14.5px] leading-relaxed text-[#352520]/85">
                      {attendance === "yes"
                        ? "We are deeply honored to share the blessings and joy of our engagement with you."
                        : "Thank you for sending word. Your blessings remain close to our hearts on this special day."}
                    </p>

                    <div
                      aria-hidden="true"
                      className="mx-auto my-3.5 flex w-full max-w-[210px] items-center gap-2.5"
                    >
                      <span className="h-[0.75px] flex-1 bg-[#C5A059]/45" />
                      <span className="text-[7px] text-[#C5A059]">◆</span>
                      <span className="h-[0.75px] flex-1 bg-[#C5A059]/45" />
                    </div>

                    <div className="mx-auto max-w-[300px] space-y-2 text-left">
                      <div className="flex items-baseline justify-between border-b border-[#C5A059]/25 pb-2">
                        <span className="font-[family-name:var(--font-cinzel)] text-[9.5px] font-bold tracking-[0.2em] text-[#8B6834] uppercase">
                          Honored Guest
                        </span>
                        <span className="font-[family-name:var(--font-cormorant)] text-[18px] italic font-semibold text-[#731924]">
                          {guestName.trim()}
                        </span>
                      </div>

                      {attendance === "yes" && (
                        <div className="flex items-baseline justify-between border-b border-[#C5A059]/25 pb-2">
                          <span className="font-[family-name:var(--font-cinzel)] text-[9.5px] font-bold tracking-[0.2em] text-[#8B6834] uppercase">
                            Engagement Date
                          </span>
                          <span className="font-[family-name:var(--font-cinzel)] text-[10.5px] font-semibold tracking-[0.12em] text-[#731924] uppercase">
                            1 JAN 2027 · 11:00 AM
                          </span>
                        </div>
                      )}

                      {note.trim() && (
                        <div className="pt-0.5 text-center">
                          <p className="font-[family-name:var(--font-cormorant)] text-[14px] italic leading-relaxed text-[#352520]/80">
                            &ldquo;{note.trim()}&rdquo;
                          </p>
                        </div>
                      )}
                    </div>

                    <p className="mt-3.5 font-[family-name:var(--font-cinzel)] text-[9px] font-medium tracking-[0.26em] text-[#8B6834]/75 uppercase">
                      REF {keepsakeCode}
                    </p>

                    <div className="mt-4 flex flex-col items-center gap-2">
                      {attendance === "yes" && (
                        <button
                          type="button"
                          onClick={() =>
                            downloadEngagementCalendar(guestName.trim())
                          }
                          className="inline-flex w-full max-w-[240px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#731924] px-5 py-2.5 font-[family-name:var(--font-cinzel)] text-[10.5px] font-bold tracking-[0.18em] text-[#FDFBF7] uppercase shadow-[0_6px_16px_rgba(115,25,36,0.22)] transition hover:bg-[#5C131C]"
                        >
                          <CalendarPlus className="h-3.5 w-3.5" />
                          Save to Calendar
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="inline-flex cursor-pointer items-center gap-1.5 px-3 py-1 font-[family-name:var(--font-cinzel)] text-[10px] font-semibold tracking-[0.18em] text-[#8B6834] uppercase transition hover:text-[#731924]"
                      >
                        <PenLine className="h-3 w-3" />
                        Edit Response
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Bottom Filigree Crest */}
            <div className="relative z-10 mt-3">
              <FiligreeCrest flip />
            </div>
          </motion.div>

          {/* ════════════════════════════════════════════════════════════════
              SWAN-WING GATEFOLD OVERLAY
              Closed: full embossed ivory swans kissing at the center medallion.
              Opened: both swan wings part completely outward & fade away (0%)
              leaving the clean blush RSVP card completely unobstructed.
              ════════════════════════════════════════════════════════════════ */}
          <div
            className={`absolute inset-0 z-30 overflow-hidden rounded-[28px] ${
              isGateOpen ? "pointer-events-none" : "cursor-pointer"
            }`}
            style={{
              perspective: "1400px",
              boxShadow: isGateOpen
                ? "none"
                : "0 24px 60px rgba(115, 25, 36, 0.22)",
            }}
            onClick={!isGateOpen ? handleOpenGate : undefined}
            role={!isGateOpen ? "button" : undefined}
            tabIndex={!isGateOpen ? 0 : undefined}
            aria-label={!isGateOpen ? "Tap swan medallion to open RSVP card" : undefined}
            onKeyDown={
              !isGateOpen
                ? (e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleOpenGate();
                    }
                  }
                : undefined
            }
          >
            {/* LEFT SWAN WING DOOR (travels exact -52% half-width slowly & smoothly with pure GPU slide) */}
            <motion.div
              aria-hidden="true"
              className="absolute inset-0 will-change-transform"
              style={{
                clipPath: "inset(0 50% 0 0)",
              }}
              animate={{
                x: isGateOpen ? "-52%" : "0%",
                opacity: isGateOpen ? 0 : 1,
              }}
              transition={{
                x: {
                  duration: isGateOpen ? 2.4 : 0.6,
                  ease: [0.42, 0, 0.28, 1],
                },
                opacity: {
                  duration: isGateOpen ? 0.9 : 0.3,
                  delay: isGateOpen ? 1.55 : 0,
                  ease: "easeOut",
                },
              }}
            >
              <Image
                src="/images/rsvp-swan-cover-hd.jpg"
                alt=""
                fill
                unoptimized
                sizes="(max-width: 1024px) 100vw, 440px"
                className="select-none object-cover object-center"
              />
              <div
                className="absolute inset-y-0 left-1/2 w-[10px] -translate-x-full"
                style={{
                  background:
                    "linear-gradient(to left, rgba(115,25,36,0.28), rgba(197,160,89,0.12) 45%, transparent)",
                }}
              />
            </motion.div>

            {/* RIGHT SWAN WING DOOR (travels exact +52% half-width slowly & smoothly with pure GPU slide) */}
            <motion.div
              aria-hidden="true"
              className="absolute inset-0 will-change-transform"
              style={{
                clipPath: "inset(0 0 0 50%)",
              }}
              animate={{
                x: isGateOpen ? "52%" : "0%",
                opacity: isGateOpen ? 0 : 1,
              }}
              transition={{
                x: {
                  duration: isGateOpen ? 2.4 : 0.6,
                  ease: [0.42, 0, 0.28, 1],
                },
                opacity: {
                  duration: isGateOpen ? 0.9 : 0.3,
                  delay: isGateOpen ? 1.55 : 0,
                  ease: "easeOut",
                },
              }}
            >
              <Image
                src="/images/rsvp-swan-cover-hd.jpg"
                alt=""
                fill
                unoptimized
                sizes="(max-width: 1024px) 100vw, 440px"
                className="select-none object-cover object-center"
              />
              <div
                className="absolute inset-y-0 left-1/2 w-[10px]"
                style={{
                  background:
                    "linear-gradient(to right, rgba(115,25,36,0.28), rgba(197,160,89,0.12) 45%, transparent)",
                }}
              />
            </motion.div>

            {/* Champagne light flare bursting from the unlocked medallion */}
            <AnimatePresence>
              {showFlare && (
                <motion.div
                  aria-hidden="true"
                  initial={{ scale: 0.25, opacity: 0.95 }}
                  animate={{ scale: 2.6, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.95, ease: "easeOut" }}
                  className="pointer-events-none absolute left-1/2 top-[49.5%] z-40 h-[180px] w-[180px] -translate-x-1/2 -translate-y-1/2 rounded-full"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(255,248,225,0.95) 0%, rgba(235,196,114,0.45) 45%, transparent 72%)",
                  }}
                />
              )}
            </AnimatePresence>

            {/* Rotating & breathing pink flower medallion button seated dead-center */}
            <AnimatePresence>
              {!isGateOpen && (
                <motion.div
                  key="medallion-prompt"
                  initial={{ opacity: 0, scale: 0.88 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.35, rotate: 28 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute left-1/2 top-[49.5%] z-40 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center"
                >
                  {/* Soft pulsing gold halo ring framing the medallion */}
                  <motion.span
                    aria-hidden="true"
                    animate={{ scale: [1, 1.18, 1], opacity: [0.45, 0.9, 0.45] }}
                    transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                    className="h-[104px] w-[104px] rounded-full border border-[#F5DDA0]/90"
                    style={{
                      boxShadow: "0 0 28px rgba(235, 196, 114, 0.78)",
                    }}
                  />

                  {/* Smoothly rotating & breathing transparent pink daisy flower */}
                  <motion.div
                    className="absolute flex h-[78px] w-[78px] items-center justify-center will-change-transform"
                    animate={{
                      rotate: 360,
                      scale: [1, 1.08, 1],
                    }}
                    transition={{
                      rotate: { duration: 12, repeat: Infinity, ease: "linear" },
                      scale: { duration: 2.8, repeat: Infinity, ease: "easeInOut" },
                    }}
                  >
                    <Image
                      src="/images/rsvp-pink-flower.png"
                      alt="Tap flower to open RSVP invitation"
                      fill
                      unoptimized
                      sizes="78px"
                      className="select-none object-contain drop-shadow-[0_6px_12px_rgba(115,25,36,0.28)]"
                    />
                  </motion.div>

                  {/* Compact crisp call-to-action pill gently floating below the pearl drop */}
                  <motion.span
                    animate={{ opacity: [0.78, 1, 0.78], y: [0, -2, 0] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-[122px] whitespace-nowrap rounded-full border border-[#C5A059]/65 bg-[#FCF5F1]/90 px-3 py-1 font-[family-name:var(--font-cinzel)] text-[9.5px] font-bold tracking-[0.2em] text-[#731924] uppercase shadow-sm"
                  >
                    Tap to RSVP
                  </motion.span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Subtle twinkling glints over the closed swan wings */}
            {!isGateOpen && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-30"
              >
                {[
                  { left: "24%", top: "30%", delay: 0.2 },
                  { left: "76%", top: "28%", delay: 1.0 },
                  { left: "34%", top: "14%", delay: 1.6 },
                  { left: "66%", top: "79%", delay: 0.6 },
                ].map((pt, idx) => (
                  <motion.span
                    key={idx}
                    style={{
                      position: "absolute",
                      left: pt.left,
                      top: pt.top,
                      fontSize: 12,
                      color: "#FFF8E6",
                      textShadow: "0 0 10px rgba(235,196,114,0.95)",
                    }}
                    animate={{
                      opacity: [0.2, 1, 0.2],
                      scale: [0.7, 1.3, 0.7],
                    }}
                    transition={{
                      duration: 2.6,
                      delay: pt.delay,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    ✦
                  </motion.span>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
