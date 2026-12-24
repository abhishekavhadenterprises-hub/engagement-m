"use client";

import React, { useEffect, useRef, useState } from "react";
import { OpeningEnvelope } from "@/components/OpeningEnvelope";
import { HeroSection } from "@/components/HeroSection";
import { MomentsInTimeSection } from "@/components/MomentsInTimeSection";
import { AuspiciousInvitationSection } from "@/components/AuspiciousInvitationSection";
import { CelebrationVenueSection } from "@/components/CelebrationVenueSection";
import { WeddingScheduleSection } from "@/components/WeddingScheduleSection";
import { RsvpSection } from "@/components/RsvpSection";
import { CountdownSection } from "@/components/CountdownSection";
import { WeddingFooter } from "@/components/WeddingFooter";

export default function Home() {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const momentsRef = useRef<HTMLElement>(null);

  // Always start cleanly at the top (Home / Opening Card) on page refresh
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
  }, []);

  // Lock body scroll while the opening envelope is closed
  useEffect(() => {
    document.body.style.overflow = isEnvelopeOpen ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isEnvelopeOpen]);

  const handleOpenEnvelope = () => {
    window.scrollTo(0, 0);
    setIsEnvelopeOpen(true);
  };

  const handleScrollNext = () => {
    momentsRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="flex min-h-[100svh] items-start justify-center bg-[#EBDCB9]">
      {/* Centered 480px Mobile Invitation Frame */}
      <main className="relative min-h-[100svh] w-full max-w-[min(100%,65svh)] overflow-x-clip bg-[#F8F3EA] shadow-[0_0_80px_rgba(40,10,15,0.25)] min-[1025px]:max-w-[480px]">
        {/* Phase 1: Sealed Opening Envelope */}
        <OpeningEnvelope
          isOpen={isEnvelopeOpen}
          onOpen={handleOpenEnvelope}
        />

        {/* Phase 2: Main Hero with animated peacock video backdrop */}
        <HeroSection
          isRevealed={isEnvelopeOpen}
          onScrollNext={handleScrollNext}
        />

        {/* Phase 3: Our Sacred Story — Moments in Time */}
        <MomentsInTimeSection ref={momentsRef} />

        {/* Phase 4: Auspicious Invitation — Dear Friends & Family */}
        <AuspiciousInvitationSection />

        {/* Phase 5: Celebration Venue — Subhedar Empire, Manmad */}
        <CelebrationVenueSection />

        {/* Phase 6: Timeline of Events — Wedding Schedule */}
        <WeddingScheduleSection />

        {/* Phase 7: Save the Date — Interactive RSVP */}
        <RsvpSection />

        {/* Phase 8: Countdown & Traditional Footer */}
        <CountdownSection />
        <WeddingFooter />
      </main>
    </div>
  );
}
