"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { RosePetals } from "./RosePetals";

const VIDEO_SRC = "https://thinkingods.com/demos/peacock-hero/hero.mp4";

/**
 * Seconds into hero.mp4 when the peacock fan starts opening and the wedding
 * invitation typography reveals smoothly below the bird.
 * Adjust this value if your clip opens at a different second.
 */
const REVEAL_AT = 6.0;

interface HeroSectionProps {
  isRevealed: boolean;
  onScrollNext?: () => void;
}

/**
 * Exact 3-shape downward golden lotus/bud divider extracted from Southern Serenade.
 */
function LotusDivider({ width = 110 }: { width?: number }) {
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
 * Couple name with crisp white base, flowing calligraphic script,
 * and Framer Motion 110deg gold sheen sweep.
 */
function ShimmerCoupleName({
  name,
  delayed = false,
}: {
  name: string;
  delayed?: boolean;
}) {
  const scale = Math.min(1, 9 / Math.max(1, name.length));
  const fontSize = `calc(clamp(3rem, 10.8vw, 3.7rem) * ${scale})`;

  return (
    <span className="relative block leading-[1.02]">
      <span
        className="hero-text-halo relative z-[1] block font-[family-name:var(--font-cormorant)] italic font-semibold leading-[1.02] tracking-[0.02em] text-[#FFFDF7]"
        style={{
          fontSize,
          filter: "drop-shadow(0 2px 10px rgba(10, 52, 48, 0.78))",
        }}
      >
        {name}
      </span>
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] block font-[family-name:var(--font-cormorant)] italic font-semibold leading-[1.02] tracking-[0.02em]"
        style={{
          fontSize,
          backgroundImage:
            "linear-gradient(110deg, transparent 30%, rgba(255, 224, 150, 0.78) 50%, transparent 70%)",
          backgroundSize: "200% 200%",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
        animate={{ backgroundPosition: ["100% center", "-200% center"] }}
        transition={{
          repeat: Infinity,
          duration: 8,
          ease: "linear",
          delay: delayed ? 1.2 : 0,
        }}
      >
        {name}
      </motion.span>
    </span>
  );
}

/**
 * Samples the top-right corner patch (94% x, 12% y, 4% × 4%) of the video frame
 * into a 1×1 canvas and writes `--peacock-bg` so overlay gradients match the footage.
 */
function sampleBackdropFromVideo(
  video: HTMLVideoElement,
  heroEl: HTMLElement
) {
  const vw = video.videoWidth;
  const vh = video.videoHeight;
  if (!vw || !vh) return;

  try {
    const c = document.createElement("canvas");
    c.width = 1;
    c.height = 1;
    const ctx = c.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    ctx.drawImage(
      video,
      vw * 0.94,
      vh * 0.12,
      Math.max(1, vw * 0.04),
      Math.max(1, vh * 0.04),
      0,
      0,
      1,
      1
    );

    const data = ctx.getImageData(0, 0, 1, 1).data;
    if (data[3] < 200) return;

    heroEl.style.setProperty(
      "--peacock-bg",
      `rgb(${data[0]}, ${data[1]}, ${data[2]})`
    );
  } catch {
    // Keep CSS fallback token if pixel readback is blocked (e.g. file://).
  }
}

export function HeroSection({ isRevealed, onScrollNext }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const uiRevealedRef = useRef(false);
  const startedRef = useRef(false);
  const fallbackTimerRef = useRef<number | null>(null);

  const [uiRevealed, setUiRevealed] = useState(false);
  const [isReduced, setIsReduced] = useState(false);

  const clearFallbackTimer = useCallback(() => {
    if (fallbackTimerRef.current !== null) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
  }, []);

  const triggerReveal = useCallback(() => {
    if (uiRevealedRef.current) return;
    uiRevealedRef.current = true;
    clearFallbackTimer();
    setUiRevealed(true);
  }, [clearFallbackTimer]);

  const attemptPlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    // Some browsers ignore the muted attribute alone before play().
    video.muted = true;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        // Reveal gracefully via fallback timer even if autoplay is blocked.
      });
    }
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    const heroEl = heroRef.current;
    if (!video || !heroEl) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      queueMicrotask(() => setIsReduced(true));
    }

    const onLoadedData = () => {
      sampleBackdropFromVideo(video, heroEl);
    };

    const onTimeUpdate = () => {
      if (video.currentTime >= REVEAL_AT && !uiRevealedRef.current) {
        triggerReveal();
      }
    };

    const onEnded = () => {
      triggerReveal();
    };

    const onError = () => {
      triggerReveal();
    };

    video.addEventListener("loadeddata", onLoadedData);
    video.addEventListener("timeupdate", onTimeUpdate);
    video.addEventListener("ended", onEnded);
    video.addEventListener("error", onError);

    if (video.readyState >= 2) {
      sampleBackdropFromVideo(video, heroEl);
    }

    if (isRevealed && !startedRef.current) {
      startedRef.current = true;

      if (prefersReduced) {
        const jumpToEnd = () => {
          try {
            if (Number.isFinite(video.duration) && video.duration > 0) {
              video.currentTime = Math.max(0, video.duration - 0.05);
            }
          } catch {
            // Ignore seek failures.
          }
          triggerReveal();
        };
        if (video.readyState >= 1) {
          jumpToEnd();
        } else {
          video.addEventListener("loadedmetadata", jumpToEnd, { once: true });
          window.setTimeout(jumpToEnd, 2000);
        }
      } else {
        // Hard 12s safety timeout so the hero can never stay blank
        fallbackTimerRef.current = window.setTimeout(() => {
          triggerReveal();
        }, 12000);
        attemptPlay();
      }
    }

    return () => {
      clearFallbackTimer();
      video.removeEventListener("loadeddata", onLoadedData);
      video.removeEventListener("timeupdate", onTimeUpdate);
      video.removeEventListener("ended", onEnded);
      video.removeEventListener("error", onError);
    };
  }, [attemptPlay, clearFallbackTimer, isRevealed, triggerReveal]);

  return (
    <section
      ref={heroRef}
      id="hero"
      aria-label="Engagement Hero - Southern Serenade"
      className={[
        "peacock-hero relative flex min-h-[100svh] w-full select-none flex-col items-center overflow-hidden text-center",
        uiRevealed ? "is-revealed" : "",
        isReduced ? "is-reduced" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      style={{
        padding: "clamp(290px, 39svh, 385px) 16px 68px",
      }}
    >
      {/* Full-bleed animated peacock background video (100% clear, holds final open-fan frame) */}
      <video
        ref={videoRef}
        src={VIDEO_SRC}
        muted
        playsInline
        preload="auto"
        crossOrigin="anonymous"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover opacity-100"
        style={{ objectPosition: "50% 38%" }}
      />

      {/* Subtle jewel-toned peacock-teal glow behind typography so feathers stay vibrant and text pops */}
      <div
        aria-hidden="true"
        className="hero-readability-scrim pointer-events-none absolute inset-0 z-[5]"
        style={{
          background:
            "radial-gradient(ellipse 78% 44% at 50% 60%, rgba(14, 71, 66, 0.44) 0%, rgba(14, 71, 66, 0.22) 55%, transparent 82%), linear-gradient(to bottom, transparent 62%, rgba(14, 68, 64, 0.34) 84%, rgba(12, 58, 54, 0.56) 100%)",
        }}
      />

      {/* Subtle falling watercolor rose petals drifting over the scene */}
      <RosePetals count={14} />

      {/* Centered Lord Krishna cutout crowning the open peacock feathers above the text */}
      <div
        className="rv pointer-events-none absolute left-1/2 z-[15] flex -translate-x-1/2 items-center justify-center"
        style={{
          top: "clamp(28px, 7svh, 66px)",
          height: "clamp(168px, 24svh, 224px)",
          aspectRatio: "394 / 678",
          "--d": 0,
        } as React.CSSProperties}
      >
        {/* Soft warm golden aura glow behind Krishna */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-[22%] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(255, 240, 196, 0.42) 0%, rgba(236, 200, 118, 0.16) 48%, transparent 74%)",
          }}
        />
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
          className="relative h-full w-full"
        >
          <Image
            src="/images/krishna-cutout.png"
            alt="Lord Krishna blessing the engagement beneath the peacock feather crown"
            fill
            unoptimized
            priority
            sizes="180px"
            className="object-contain object-center select-none drop-shadow-[0_6px_14px_rgba(14,71,66,0.34)]"
          />
        </motion.div>
      </div>

      {/* Centered Southern Serenade engagement typography stack revealing smoothly as the fan opens */}
      <div className="relative z-20 flex w-full max-w-[360px] flex-col items-center">
        {/* 1. Curved Crest Eyebrow */}
        <div
          className="rv hero-text-halo -mb-[2px] flex w-full justify-center"
          style={{ "--d": 0 } as React.CSSProperties}
        >
          <svg
            viewBox="0 0 320 42"
            width="320"
            height="42"
            className="w-full max-w-[320px] overflow-visible"
            aria-label="The Engagement Of"
          >
            <defs>
              <path id="hero-engagement-arc" d="M 14 38 Q 160 4 306 38" />
            </defs>
            <text
              fill="#FFFDF7"
              className="font-[family-name:var(--font-cinzel)] text-[1.08rem] font-bold leading-[1.15] tracking-[0.12em] uppercase"
              style={{
                filter: "drop-shadow(0 2px 6px rgba(10, 52, 48, 0.85))",
              }}
            >
              <textPath
                href="#hero-engagement-arc"
                startOffset="50%"
                textAnchor="middle"
              >
                THE ENGAGEMENT OF
              </textPath>
            </text>
          </svg>
        </div>

        {/* 2. Top Divider */}
        <div
          className="rv mb-[2px]"
          style={{ "--d": 1 } as React.CSSProperties}
        >
          <LotusDivider width={110} />
        </div>

        {/* 3. Bride Name */}
        <div
          aria-label="Shweta"
          className="rv box-border w-full px-[6px]"
          style={{ "--d": 2 } as React.CSSProperties}
        >
          <ShimmerCoupleName name="Shweta" />
        </div>

        {/* 4. Calligraphic Ampersand Row */}
        <div
          className="rv flex w-full items-center justify-center gap-[14px]"
          style={{ "--d": 3 } as React.CSSProperties}
        >
          <span
            className="h-[0.8px] w-[32px]"
            style={{
              background: "linear-gradient(to right, transparent, #C5A059)",
            }}
          />
          <span className="hero-text-halo -translate-y-[2px] font-[family-name:var(--font-cormorant)] text-[1.85rem] italic font-semibold leading-[0.8] text-white">
            &amp;
          </span>
          <span
            className="h-[0.8px] w-[32px]"
            style={{
              background: "linear-gradient(to left, transparent, #C5A059)",
            }}
          />
        </div>

        {/* 5. Groom Name */}
        <div
          aria-label="Anuj"
          className="rv box-border w-full px-[6px]"
          style={{ "--d": 4 } as React.CSSProperties}
        >
          <ShimmerCoupleName name="Anuj" delayed />
        </div>

        {/* 6. Subtitle */}
        <p
          className="rv hero-text-halo mb-[2px] mt-[12px] font-[family-name:var(--font-cinzel)] text-[1.1rem] font-bold leading-[1.15] tracking-[0.06em] text-white uppercase"
          style={{ "--d": 5 } as React.CSSProperties}
        >
          Are Getting Engaged
        </p>

        {/* 7. Bottom Divider */}
        <div
          className="rv mb-[2px]"
          style={{ "--d": 5 } as React.CSSProperties}
        >
          <LotusDivider width={100} />
        </div>

        {/* 8. Date & Time Block */}
        <div
          className="rv mb-[2px] mt-[1px] flex w-full max-w-[320px] flex-col items-center justify-center"
          style={{ "--d": 6 } as React.CSSProperties}
        >
          <span className="hero-text-halo mb-[2px] font-[family-name:var(--font-cinzel)] text-[10.5px] font-bold leading-[1.5] tracking-[0.32em] text-white uppercase">
            JANUARY
          </span>

          {/* Royal gilded medallion date lockup (FRI · 1 · 2027) */}
          <div className="my-[3px] flex w-full max-w-[310px] items-center justify-center gap-[10px]">
            {/* Left double-hairline filigree wing: FRI */}
            <div className="flex flex-1 flex-col items-end">
              <div className="flex w-full items-center justify-end">
                <span
                  aria-hidden="true"
                  className="h-[0.8px] flex-1"
                  style={{
                    background:
                      "linear-gradient(to right, transparent 0%, rgba(197,160,89,0.78) 100%)",
                  }}
                />
              </div>
              <span className="hero-text-halo py-[5px] pr-[3px] font-[family-name:var(--font-cinzel)] text-[11px] font-bold leading-none tracking-[0.26em] text-white uppercase">
                FRI
              </span>
              <div className="flex w-full items-center justify-end">
                <span
                  aria-hidden="true"
                  className="h-[0.8px] flex-1"
                  style={{
                    background:
                      "linear-gradient(to right, transparent 0%, rgba(197,160,89,0.78) 100%)",
                  }}
                />
              </div>
            </div>

            {/* Center jewel: antique-gold scalloped crest medallion cradling 1 */}
            <div className="relative flex h-[62px] w-[62px] shrink-0 items-center justify-center">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-[4px] rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(226,198,132,0.34) 0%, rgba(226,198,132,0) 70%)",
                }}
              />

              <motion.svg
                aria-hidden="true"
                viewBox="0 0 80 80"
                className="pointer-events-none absolute inset-0 h-full w-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
              >
                <circle
                  cx="40"
                  cy="40"
                  r="37"
                  fill="none"
                  stroke="#C5A059"
                  strokeWidth="0.9"
                  strokeDasharray="2 3.2"
                  strokeOpacity="0.72"
                />
                <circle cx="40" cy="3" r="1.7" fill="#C5A059" />
                <circle cx="77" cy="40" r="1.7" fill="#C5A059" />
                <circle cx="40" cy="77" r="1.7" fill="#C5A059" />
                <circle cx="3" cy="40" r="1.7" fill="#C5A059" />
              </motion.svg>

              <span
                aria-hidden="true"
                className="absolute inset-[5px] rounded-full border border-[#C5A059]/85 shadow-[inset_0_0_12px_rgba(197,160,89,0.22),0_4px_14px_rgba(115,25,36,0.12)]"
                style={{
                  background:
                    "radial-gradient(circle at 38% 28%, #FFFDF8 0%, #F9F0DE 62%, #EFE0C2 100%)",
                }}
              />

              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-[8.5px] rounded-full border border-[#C5A059]/35"
              />

              <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute inset-[5px] overflow-hidden rounded-full"
              >
                <motion.span
                  className="block h-full w-full"
                  style={{
                    background:
                      "linear-gradient(120deg, transparent 30%, rgba(255,248,224,0.72) 50%, transparent 70%)",
                    backgroundSize: "240% 240%",
                  }}
                  animate={{
                    backgroundPosition: ["130% center", "-130% center"],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 5.8,
                    ease: "linear",
                    delay: 0.8,
                  }}
                />
              </motion.span>

              <span className="relative z-10 -translate-y-[1px] font-[family-name:var(--font-display)] text-[1.95rem] font-bold leading-none tracking-[0.02em] text-[#731924] drop-shadow-[0_1px_0_rgba(255,252,244,0.9)]">
                1
              </span>
            </div>

            {/* Right double-hairline filigree wing: 2027 */}
            <div className="flex flex-1 flex-col items-start">
              <div className="flex w-full items-center justify-start">
                <span
                  aria-hidden="true"
                  className="h-[0.8px] flex-1"
                  style={{
                    background:
                      "linear-gradient(to left, transparent 0%, rgba(197,160,89,0.78) 100%)",
                  }}
                />
              </div>
              <span className="hero-text-halo py-[5px] pl-[3px] font-[family-name:var(--font-cinzel)] text-[11px] font-bold leading-none tracking-[0.24em] text-white uppercase">
                2027
              </span>
              <div className="flex w-full items-center justify-start">
                <span
                  aria-hidden="true"
                  className="h-[0.8px] flex-1"
                  style={{
                    background:
                      "linear-gradient(to left, transparent 0%, rgba(197,160,89,0.78) 100%)",
                  }}
                />
              </div>
            </div>
          </div>

          <span className="hero-text-halo mt-[4px] font-[family-name:var(--font-cinzel)] text-[1.04rem] font-bold leading-[1.2] tracking-[0.12em] text-[#FFFDF7] uppercase">
            12:00 PM ONWARDS
          </span>
        </div>

        {/* 9. Location Pin & Venue Lockup */}
        <div
          className="rv mt-[4px] flex max-w-[96%] flex-col items-center text-center"
          style={{ "--d": 7 } as React.CSSProperties}
        >
          <div className="mb-[3px]">
            <svg
              viewBox="0 0 24 24"
              width="15"
              height="15"
              fill="#FFFDF7"
              aria-hidden="true"
              className="drop-shadow-[0_2px_6px_rgba(10,52,48,0.85)]"
            >
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
            </svg>
          </div>
          <p className="hero-text-halo font-[family-name:var(--font-cinzel)] text-[1rem] font-bold leading-[1.2] tracking-[0.1em] text-[#FFFDF7] uppercase">
            SUBHEDAR EMPIRE, MANMAD
          </p>
        </div>
      </div>

      {/* Scroll prompt anchored cleanly below venue */}
      <button
        type="button"
        onClick={onScrollNext}
        className="rv absolute bottom-[clamp(14px,2.4vh,22px)] left-1/2 z-20 flex -translate-x-1/2 cursor-pointer flex-col items-center gap-[2px] outline-none focus-visible:ring-2 focus-visible:ring-white"
        style={{ "--d": 8 } as React.CSSProperties}
      >
        <motion.span
          animate={{ y: [0, 4, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="flex flex-col items-center gap-[2px]"
        >
          <span className="hero-text-halo font-[family-name:var(--font-cinzel)] text-[9.5px] font-bold tracking-[0.24em] text-white uppercase">
            SCROLL
          </span>
          <svg
            viewBox="0 0 16 10"
            width="12"
            height="7"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.7"
            strokeLinecap="round"
            aria-hidden="true"
            className="drop-shadow-[0_1px_5px_rgba(10,52,48,0.82)]"
          >
            <path d="M1 1.5 L8 8 L15 1.5" />
          </svg>
        </motion.span>
      </button>
    </section>
  );
}
