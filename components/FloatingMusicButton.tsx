"use client";

import React from "react";
import { Volume2, VolumeX } from "lucide-react";
import { motion } from "framer-motion";

interface FloatingMusicButtonProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export function FloatingMusicButton({
  isPlaying,
  onToggle,
}: FloatingMusicButtonProps) {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      aria-label="Toggle Music"
      aria-pressed={isPlaying}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.94 }}
      className="fixed bottom-6 right-4 z-[60] flex h-[46px] w-[46px] cursor-pointer items-center justify-center rounded-full text-[#F8F3EA] backdrop-blur-sm transition-colors"
      style={{
        backgroundColor: "rgba(115, 25, 36, 0.93)",
        border: "1px solid rgba(197, 160, 89, 0.45)",
        boxShadow: "0 4px 15px rgba(0, 0, 0, 0.4)",
      }}
    >
      {isPlaying ? (
        <Volume2 className="h-[19px] w-[19px]" strokeWidth={1.8} />
      ) : (
        <VolumeX className="h-[19px] w-[19px]" strokeWidth={1.8} />
      )}
    </motion.button>
  );
}
