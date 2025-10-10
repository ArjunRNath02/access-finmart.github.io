// MobileExperienceBadge.tsx
"use client";

import { motion } from "framer-motion";
import React from "react";

export const MobileExperienceBadge: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="flex lg:hidden justify-center"
      aria-hidden={false}
      role="img"
      aria-label="20 plus years badge"
    >
      {/* Animated circle */}
      <motion.div
        animate={{ y: [0, -3, 0], scale: [1, 1.03, 1] }}
        transition={{ repeat: Infinity, duration: 2.6, ease: "easeInOut" }}
        style={{
          width: 80,
          height: 80,
          borderRadius: 9999,
          boxShadow: "0 10px 24px rgba(148, 116, 25, 0.18), inset 0 1px 0 rgba(255,255,255,0.12)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
        className="bg-gradient-to-br from-yellow-700 via-yellow-400 to-yellow-600"
      >
        {/* Text (centered) */}
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              fontSize: 18,
              fontWeight: 700,
              lineHeight: 1,
              color: "white",
              textShadow: "0 2px 6px rgba(0,0,0,0.35)",
              letterSpacing: 0.4,
            }}
          >
            20+
          </div>
          <div
            style={{
              fontSize: 10,
              fontWeight: 600,
              color: "rgba(255,255,255,0.95)",
              marginTop: 2,
              lineHeight: 1,
            }}
          >
            Years
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
