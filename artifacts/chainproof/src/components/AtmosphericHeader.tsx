import React from "react";
import { motion } from "framer-motion";
import heroBg from "@/assets/hero-bg.png";
import dotsOverlay from "@/assets/dots.png";
import { GRAIN } from "@/lib/design";

interface Props {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}

export default function AtmosphericHeader({ eyebrow, title, subtitle }: Props) {
  return (
    <div className="relative flex flex-col items-center justify-end px-4 pt-40 pb-20 text-center overflow-hidden">
      {/* BG */}
      <motion.img
        src={heroBg}
        alt=""
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
        style={{ objectFit: "cover", objectPosition: "center 30%", filter: "hue-rotate(-30deg) saturate(0.75)" }}
        initial={{ scale: 1.04 }}
        animate={{ scale: 1.04, x: [0, 6, -4, 0], y: [0, -3, 3, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute inset-0 pointer-events-none z-[1]" style={{ background: "rgba(12,48,180,0.88)", mixBlendMode: "color" }} />
      <motion.div
        className="absolute inset-0 pointer-events-none z-[1]"
        style={{ background: "rgba(40,100,255,0.18)", mixBlendMode: "screen" }}
        animate={{ opacity: [1, 0.45, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute bottom-0 left-0 right-0 h-[55%] pointer-events-none z-[1]" style={{ background: "linear-gradient(to bottom, transparent 0%, #000 100%)" }} />
      <div className="absolute inset-0 pointer-events-none z-[2]" style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.15) 60%, transparent 100%)" }} />
      <div className="absolute inset-0 w-full h-full pointer-events-none z-[3]" style={{ backgroundImage: `url(${dotsOverlay})`, backgroundRepeat: "repeat-y", backgroundSize: "100%", opacity: 0.35, mixBlendMode: "screen" }} />
      <div className="absolute inset-0 pointer-events-none z-[4]" style={{ backgroundImage: GRAIN, opacity: 0.05, mixBlendMode: "overlay" }} />

      <div className="relative z-10 max-w-3xl mx-auto">
        {eyebrow && (
          <motion.p
            className="mb-4 font-mono text-[10px] tracking-widest uppercase text-gray-400"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05, ease: "easeOut" }}
          >
            {eyebrow}
          </motion.p>
        )}
        <motion.h1
          className="text-4xl md:text-6xl font-medium tracking-tight text-white"
          style={{ textShadow: "0 2px 24px rgba(0,0,0,0.6)" }}
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: eyebrow ? 0.15 : 0.05, ease: "easeOut" }}
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            className="mt-5 text-base md:text-lg text-white/70 leading-relaxed max-w-xl mx-auto"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </div>
  );
}
