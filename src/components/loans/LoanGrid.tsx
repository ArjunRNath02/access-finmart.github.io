/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { memo } from "react";
import LoanCard from "./LoanCard";


interface LoanGridProps {
  loans: any[];
  onNavigate: (page: "home" | "emi-calculator" | "explore-loans" | "contact") => void;
}

function LoanGrid({ loans, onNavigate }: LoanGridProps) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
      {loans.map((loan, index) => (
        <LoanCard key={loan.id} loan={loan} index={index} onNavigate={onNavigate} />
      ))}
    </div>
  );
}

export default memo(LoanGrid);
