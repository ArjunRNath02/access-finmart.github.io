/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { motion } from "framer-motion";
import { useMemo, useState, memo, Suspense } from "react";
import Image from "next/image";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Shield,
  Award,
  Users,
  MessageSquare,
  User,
  Send,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { easeOut } from "framer-motion";
import { images } from "@/constants/images";


const contactInfo = [
  { icon: Phone, title: "Phone", details: ["+91 9946764100", "+91 8606494100"] },
  { icon: Mail, title: "Email", details: ["sales@accessfinmart.com", "shyam@accessfinmart.com"] },
  { icon: Clock, title: "Working Hours", details: ["Mon–Sat: 9 AM – 6 PM", "Sun: 10 AM – 4 PM"] },
];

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

const teamInfo = [
  { name: "Shyam", mail: "shyam@accessfinmart.com", color: "bg-green-500" },
  { name: "Sajith", mail: "sajith@accessfinmart.com", color: "bg-blue-500" },
  { name: "Sangeetha", mail: "sangeetha@accessfinmart.com", color: "bg-yellow-500" },
];

const fadeParent = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.15 },
  },
};

const fadeItem = {
  hidden: { opacity: 0, y: 25 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: easeOut } },
};


const OfficeCard = memo(({ office }: any) => (
  <motion.a
    href={office.map}
    target="_blank"
    rel="noopener noreferrer"
    variants={fadeItem}
    className="group block"
  >
    <Card className="shadow-lg border-none rounded-2xl overflow-hidden hover:scale-[1.015] transition-transform duration-300">
      <div className="relative h-56 md:h-64">
        <Image
          src={images.corporate}
          alt={office.title}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
        <div className="absolute bottom-5 left-5 text-white">
          <div className="flex items-center gap-2 mb-1">
            <MapPin className="w-5 h-5 text-blue-400" />
            <h4 className="font-bold text-lg">{office.title}</h4>
          </div>
          {office.address.map((line: string, i: number) => (
            <p key={i} className="text-xs opacity-90">{line}</p>
          ))}
          <span className="inline-block mt-3 px-4 py-2 text-xs font-medium bg-white/20 backdrop-blur-sm rounded-lg border border-white/30 group-hover:bg-white/30 transition">
            Open in Maps →
          </span>
        </div>
      </div>
    </Card>
  </motion.a>
));

OfficeCard.displayName = "OfficeCard";

const ContactInfo = memo(() => (
  <Card className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-md border-0">
    <CardContent className="p-8 space-y-6">
      <h2 className="text-xl font-semibold text-gray-900">Contact Information</h2>
      {contactInfo.map((info, i) => (
        <div key={i} className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-600">
            <info.icon className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-semibold text-gray-900">{info.title}</h4>
            {info.details.map((d, idx) => (
              <p key={idx} className="text-sm text-gray-600">{d}</p>
            ))}
          </div>
        </div>
      ))}
    </CardContent>
  </Card>
));

ContactInfo.displayName = "ContactInfo";

const TeamSection = memo(() => (
  <Card className="shadow-md border-none bg-white rounded-2xl">
    <CardHeader>
      <CardTitle className="text-xl font-semibold text-blue-900">Meet Our Team</CardTitle>
    </CardHeader>
    <CardContent>
      <div className="grid sm:grid-cols-3 gap-6">
        {teamInfo.map((member) => (
          <div
            key={member.name}
            className="flex flex-col items-center bg-blue-50 rounded-xl p-5 hover:shadow-lg transition-transform"
          >
            <div className={`w-14 h-14 rounded-full ${member.color} flex items-center justify-center mb-3 shadow`}>
              <User className="w-7 h-7 text-white" />
            </div>
            <h4 className="font-semibold text-gray-900">{member.name}</h4>
            <a href={`mailto:${member.mail}`} className="text-blue-600 text-sm hover:underline mt-1">
              {member.mail}
            </a>
          </div>
        ))}
      </div>
    </CardContent>
  </Card>
));

TeamSection.displayName = "TeamSection";


export default function ContactPage() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const whatsappLink = useMemo(() => {
    const text = encodeURIComponent(`Hello, my name is ${name}. ${message}`);
    return `https://wa.me/918606494100?text=${text}`;
  }, [name, message]);

  return (
    <div className="min-h-screen py-16 bg-gradient-to-b from-white via-gray-50 to-gray-100">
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
          {/* Left: Chat Form + Team */}
          <div className="lg:col-span-2 space-y-10">
            <Card className="backdrop-blur-md bg-white/80 shadow-lg border-0 rounded-2xl">
              <CardContent className="p-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
                  <MessageSquare className="w-6 h-6 text-green-600" />
                  Chat with Us on WhatsApp
                </h2>
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-green-500 outline-none bg-white"
                  />
                  <textarea
                    placeholder="Your Message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-green-500 outline-none bg-white"
                  />
                  <Button asChild className="bg-green-600 hover:bg-green-700 text-white w-full sm:w-auto px-8 py-2 rounded-xl">
                    <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                      <Send className="w-5 h-5 mr-2" /> Send via WhatsApp
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Lazy-load Team Section */}
            <Suspense fallback={<div className="h-40 bg-gray-100 animate-pulse rounded-2xl" />}>
              <TeamSection />
            </Suspense>
          </div>

          {/* Right: Info + Why Choose Us */}
          <div className="space-y-10">
            <ContactInfo />

            <Card className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white rounded-2xl shadow-md border-0">
              <CardContent className="p-8 space-y-4">
                <h2 className="text-xl font-bold mb-4">Why Choose Us?</h2>
                {[
                  { icon: Users, text: "500+ Satisfied Clients" },
                  { icon: Shield, text: "98% Loan Approval Rate" },
                  { icon: Award, text: "Certified Expert Team" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 opacity-95 hover:opacity-100 transition">
                    <item.icon className="w-5 h-5" /> {item.text}
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
