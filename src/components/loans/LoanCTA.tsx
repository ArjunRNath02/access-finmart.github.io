"use client";

import React, { memo } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Calculator, MessageCircle, ArrowRight } from "lucide-react";

interface LoanCTAProps {
  onNavigate: (page: "home" | "emi" | "loans" | "contact") => void;
}

function LoanCTA({ onNavigate }: LoanCTAProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="relative bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-3xl shadow-xl overflow-hidden px-8 py-12 text-center"
    >
      {/* Decorative Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.2)_0%,transparent_60%)] pointer-events-none" />

      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-3xl font-extrabold mb-4"
      >
        Ready to Take the Next Step?
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-lg text-blue-100 max-w-2xl mx-auto mb-8"
      >
        Use our EMI Calculator to plan your loan smartly — or reach out to our experts for personalized guidance.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
        className="flex flex-col sm:flex-row justify-center items-center gap-4"
      >
        <Button
          onClick={() => onNavigate("emi")}
          className="bg-white text-blue-600 hover:bg-blue-100 rounded-full px-6 py-3 text-base font-semibold flex items-center gap-2 transition-all"
        >
          <Calculator className="w-5 h-5" />
          EMI Calculator
        </Button>

        <Button
          onClick={() => onNavigate("contact")}
          variant="outline"
          className="bg-white text-blue-600 hover:bg-blue-100 rounded-full px-6 py-3 text-base font-semibold flex items-center gap-2 transition-all"
        >
          <MessageCircle className="w-5 h-5" />
          Contact Us <ArrowRight className="w-4 h-4 ml-1" />
        </Button>
      </motion.div>
    </motion.div>
  );
}

export default memo(LoanCTA);
