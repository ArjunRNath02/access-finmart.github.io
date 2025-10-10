/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { images } from "@/constants/images";
import { Card } from "@/components/ui/card";
import { fadeItem } from "./animationsContact";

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
          src={images.banner}
          alt={office.title}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 backdrop-blur-[1px] bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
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
export default OfficeCard;
