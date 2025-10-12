"use client";

import { easeOut, motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { images } from "@/constants/images";
import { ExperienceAnimation } from "./ExperienceAnimation";
import { MobileExperienceBadge } from "./MobileExperience";

const stats = [
  { value: "50+", label: "Partner Banks" },
  { value: "₹500Cr+", label: "Loans Disbursed" },
  { value: "10K+", label: "Happy Customers" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.25, ease: easeOut },
  }),
};

export const HeroSection = () => {
  return (
    <section className="relative w-full min-h-[90vh] md:min-h-screen flex flex-col justify-center overflow-hidden bg-blue-950 text-white">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={images.banner}
          alt="Access Finmart Office"
          fill
          priority
          className="object-cover object-center opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-b sm:bg-gradient-to-r from-blue-900 via-blue-800/95 to-transparent" />
      </div>

      {/* Light Accent Glow */}
      <div className="absolute bottom-0 right-0 w-[16rem] h-[16rem] sm:w-[22rem] sm:h-[22rem] bg-blue-400/30 rounded-full blur-[100px] sm:blur-[140px]" />

      {/* Content Wrapper */}
      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between px-5 sm:px-10 lg:px-20 py-14 sm:py-20 gap-12 sm:gap-16">
        {/* Left Section */}
        <motion.div
          className="w-full lg:w-[55%] text-center lg:text-left space-y-6 sm:space-y-8"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
        >
          <motion.h1
            className="font-extrabold text-3xl sm:text-5xl md:text-6xl lg:text-[4rem] leading-tight sm:leading-snug"
            variants={fadeUp}
          >
            Empowering Your Growth with{" "}
            <span className="text-yellow-400">Smarter Finance</span>
          </motion.h1>

          <motion.p
            className="text-base sm:text-lg md:text-xl text-blue-100 max-w-xl mx-auto lg:mx-0 leading-relaxed px-1 sm:px-0"
            variants={fadeUp}
            custom={1}
          >
            From business loans to working capital — Access Finmart connects you
            with 50+ banks and NBFCs to unlock funding that fuels your ambitions.
          </motion.p>

          <motion.p
            className="italic text-base sm:text-lg md:text-xl text-yellow-400/90 font-medium"
            variants={fadeUp}
            custom={1.2}
          >
            “Access Your Growth – Smarter Finance, Stronger Future.”
          </motion.p>

          {/* Mobile Animation  */}
          <motion.div
            className="flex lg:hidden justify-center mt-6 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.2 }}
          >
            <div className="flex lg:hidden justify-center mt-4 mb-4 right-4 bottom-74 absolute">
              <MobileExperienceBadge />
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 pt-4"
            variants={fadeUp}
            custom={2}
          >
            <Link href="/contact">
              <button className="w-full sm:w-auto px-7 py-3 md:px-9 md:py-4 bg-yellow-400 text-blue-950 font-semibold rounded-full text-lg shadow-xl hover:bg-yellow-500 hover:shadow-yellow-400/40 transition-all duration-300 hover:-translate-y-1">
                🚀 Apply Now
              </button>
            </Link>
            <Link href="/loans">
              <button className="w-full sm:w-auto px-7 py-3 md:px-9 md:py-4 border-2 border-white/80 text-white font-semibold rounded-full text-lg hover:bg-white/10 transition-all duration-300 hover:-translate-y-1">
                Explore Loans
              </button>
            </Link>
          </motion.div>

          {/* Stats Row */}
          <motion.div
            className="grid grid-cols-3 sm:flex sm:flex-wrap justify-center lg:justify-start gap-6 sm:gap-10 pt-8 sm:pt-10"
            variants={fadeUp}
            custom={3}
          >
            {stats.map((stat, i) => (
              <div
                key={i}
                className="flex flex-col items-center sm:items-start text-center sm:text-left"
              >
                <p className="font-extrabold text-2xl sm:text-4xl md:text-5xl text-yellow-400 drop-shadow-lg">
                  {stat.value}
                </p>
                <p className="text-sm sm:text-base md:text-lg text-blue-100">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Animation Section (Desktop Only) */}
        <motion.div
          className="hidden lg:flex w-full lg:w-[45%] justify-center mt-8 lg:mt-0 relative left-20 bottom-60"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          <div className="relative scale-[0.85] sm:scale-95 md:scale-100 translate-y-2 sm:translate-y-0">
            <ExperienceAnimation />
          </div>
        </motion.div>

      </div>
    </section>
  );
};
