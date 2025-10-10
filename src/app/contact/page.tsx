"use client";

import { fadeParent, fadeItem } from "@/components/contact/animationsContact";
import ChatForm from "@/components/contact/ChatForm";
import ContactInfo from "@/components/contact/ContactInfo";
import OfficeCard from "@/components/contact/OfficeCard";
import TeamSection from "@/components/contact/TeamSection";
import WhyChooseUs from "@/components/contact/WhyChooseUs";
import { motion } from "framer-motion";
import { Suspense } from "react";

const offices = [
  {
    title: "Corporate Office",
    address: [
      "1st Floor, Vyapara Bhavan,",
      "Palarivattom Junction, Palarivattom, Ernakulam",
      "PIN - 682025, Kerala",
    ],
    map: "https://www.google.com/maps?q=Vyapara+Bhavan+Palarivattom,+Ernakulam,+Kerala",
  },
  {
    title: "Regional Office",
    address: [
      "P.G Building, Apsara Junction,",
      "A.C Road, Cherthala,",
      "PIN - 688521, Kerala",
    ],
    map: "https://www.google.com/maps?q=ACCESS+FINMART,+PG+Building+Apsara+Junction,+Cherthala,+Kerala+688521",
  },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div initial="hidden" animate="show" variants={fadeParent} className="text-center mb-14">
          <motion.h1 variants={fadeItem} className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
            Get in Touch with Us
          </motion.h1>
          <motion.p variants={fadeItem} className="text-lg text-gray-600 max-w-2xl mx-auto">
            We’re here to provide guidance, documentation, and complete support for your loan journey.
          </motion.p>
        </motion.div>

        {/* Offices */}
        <motion.div variants={fadeParent} initial="hidden" animate="show" className="grid md:grid-cols-2 gap-10 mb-16">
          {offices.map((office) => <OfficeCard key={office.title} office={office} />)}
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-10">
            <ChatForm />
            <Suspense fallback={<div className="h-40 bg-gray-100 animate-pulse rounded-2xl" />}>
              <TeamSection />
            </Suspense>
          </div>

          <div className="space-y-10">
            <ContactInfo />
            <WhyChooseUs />
          </div>
        </div>
      </div>
    </div>
  );
}
