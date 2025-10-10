"use client";

import { motion } from "framer-motion";

export const ExperienceAnimation = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, type: "spring", stiffness: 200 }}
      className="relative w-48 h-48 min-w-12 min-h-12 flex items-center justify-center top-12"
    >
      {/* Outer Glowing Ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
        className="absolute w-56 h-56 border-4 border-yellow-400/70 rounded-full shadow-[0_0_30px_5px_rgba(255,215,0,0.2)]"
      />

      {/* Inner Gradient Ring */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
        className="absolute w-48 h-48 rounded-full bg-gradient-to-r from-yellow-700 via-yellow-400 to-yellow-600 blur-[0.5px] opacity-80"
      />

      {/* 🔆 Rotating Rays */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
        className="absolute inset-0 flex items-center justify-center"
      >
        {[...Array(24)].map((_, i) => {
          const angle = (360 / 24) * i;
          return (
            <div
              key={i}
              className="absolute w-[2px] h-6 bg-gradient-to-t from-yellow-400/10 via-yellow-300/40 to-yellow-100/90 rounded-full"
              style={{
                transform: `rotate(${angle}deg) translateY(-110px)`,
                transformOrigin: "center center",
              }}
            />
          );
        })}
      </motion.div>

      {/* Central Badge */}
      <div className="relative w-36 h-36 rounded-full bg-gradient-to-br from-yellow-700 via-yellow-400 to-yellow-600 shadow-2xl flex flex-col items-center justify-center border border-yellow-200/40">
        <p className="text-3xl md:text-4xl font-extrabold text-white drop-shadow-lg">
          20+
        </p>
        <p className="text-xs md:text-sm font-semibold text-white mt-1">
          Years of Expertise
        </p>
      </div>
    </motion.div>
  );
};
