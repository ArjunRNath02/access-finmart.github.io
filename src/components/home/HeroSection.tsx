"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { images } from "@/constants/images";
import { ExperienceAnimation } from "./ExperienceAnimation";

const stats = [
  { value: "50+", label: "Partner Banks" },
  { value: "₹500Cr+", label: "Loans Disbursed" },
  { value: "100K+", label: "Happy Customers" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.2 },
  }),
};

export const HeroSection = () => {
  return (
    <section className="relative w-full min-h-[90vh] md:min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 -z-10">
        <Image
          src={images.banner}
          alt="Finance Hero Background"
          fill
          priority
          className="object-cover object-center"
        />

        {/* Blue Tint Overlay (only left side) */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 via-blue-800/60 to-transparent" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-12 right-0 w-[22rem] h-[22rem] bg-gradient-to-tr from-indigo-500/30 to-blue-300/20 rounded-full blur-[120px]" />

      {/* Content */}
      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between px-6 sm:px-10 lg:px-20 py-12 md:py-20">
        {/* Left Section */}
        <motion.div
          className="w-full lg:w-[55%] text-center lg:text-left space-y-8 text-white"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
        >
          <motion.h1
            className="font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight"
            variants={fadeUp}
          >
            Your Gateway to{" "}
            <span className="text-yellow-400">50+ Banks</span> & NBFCs
          </motion.h1>

          <motion.p
            className="text-base sm:text-lg md:text-xl max-w-xl mx-auto lg:mx-0 text-blue-100"
            variants={fadeUp}
            custom={1}
          >
            At Access Finmart, we turn complex loan processes into simple, 
            stress-free solutions — so you can focus on growing your business, 
            not chasing paperwork.
          </motion.p>

  <motion.p
            className="text-base sm:text-lg md:text-xl max-w-xl mx-auto lg:mx-0 text-blue-100 font-bold"
            variants={fadeUp}
            custom={1}
          >
               “Access Your Growth – Smarter Finance, Stronger Future.”
          </motion.p>


          {/* CTA Buttons */}
          <motion.div
            className="flex flex-wrap justify-center lg:justify-start gap-4"
            variants={fadeUp}
            custom={2}
          >
            <Link href="/contact">
              <button className="px-6 md:px-8 py-3 md:py-4 bg-yellow-500 hover:bg-yellow-600 text-blue-900 rounded-full font-semibold text-base md:text-lg shadow-lg hover:scale-105 transition">
                🚀 Apply Now
              </button>
            </Link>
            <Link href="/loans">
              <button className="px-6 md:px-8 py-3 md:py-4 border-2 border-white text-white rounded-full font-semibold text-base md:text-lg hover:bg-white/10 hover:scale-105 transition">
                Explore Loans
              </button>
            </Link>
          </motion.div>

          {/* Inline Stats */}
          <motion.div
            className="flex flex-wrap justify-center lg:justify-start gap-8 pt-6 text-white/90"
            variants={fadeUp}
            custom={3}
          >
            {stats.map((stat, i) => (
              <div key={i} className="flex flex-col items-center lg:items-start">
                <p className="font-bold text-3xl md:text-4xl">{stat.value}</p>
                <p className="text-sm md:text-base text-blue-100">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Animation */}
        <motion.div
          className="w-full lg:w-[45%] flex justify-center relative mt-10 lg:mt-0"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
        >
          <div className="absolute -top-12 right-4 sm:-top-16 sm:right-8 md:-top-100 md:right-0 scale-75 sm:scale-90 md:scale-100">
            <ExperienceAnimation />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
