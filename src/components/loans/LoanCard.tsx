/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import Image from "next/image";
import LoanDetailsModal from "@/components/loans/LoanDetailsModal";

interface LoanCardProps {
  loan: any;
  index: number;
  onNavigate: (
    page: "home" | "emi-calculator" | "explore-loans" | "contact"
  ) => void;
}

const LoanCard = (({ loan, index, onNavigate }: LoanCardProps) => {
  const Icon = loan.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="group"
    >
      <Card className="h-full border-0 shadow-md hover:shadow-xl rounded-2xl overflow-hidden transition-transform duration-300 group-hover:scale-[1.02] bg-white/90 backdrop-blur-sm">
        <div className="relative h-44 w-full">
          <Image
            src={loan.banner}
            alt={loan.title}
            fill
            className="object-cover rounded-t-2xl"
          />
          <div className="absolute top-3 left-3 bg-white/80 backdrop-blur-md p-2 rounded-full shadow-sm">
            <Icon className="w-6 h-6 text-blue-600" />
          </div>
        </div>

        <CardHeader className="pb-2 px-6 border-b">
          <CardTitle className="text-lg font-bold text-gray-900">
            {loan.title}
          </CardTitle>
          <LoanDetailsModal loan={loan} onNavigate={onNavigate} />
        </CardHeader>

        <CardContent className="px-6 py-4 space-y-3">
          <p className="text-gray-600 text-sm leading-relaxed">
            {loan.description}
          </p>

          <div className="flex flex-col gap-2">
            <div className="flex justify-between bg-gray-50 p-2 rounded-lg text-sm">
              <span className="text-gray-500">Loan Amount</span>
              <span className="font-semibold">{loan.keyFeatures.loanAmount}</span>
            </div>
            <div className="flex justify-between bg-gray-50 p-2 rounded-lg text-sm">
              <span className="text-gray-500">Interest Rate</span>
              <span className="font-semibold">{loan.keyFeatures.interestRate}</span>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-sm text-gray-800 mb-1">
              Key Features:
            </h4>
            <ul className="space-y-1">
              {loan.keyFeatures.other?.slice(0, 3).map((feature: string, i: number) => (
                <li key={i} className="flex items-center text-sm text-gray-700">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
});

export default React.memo(LoanCard);
