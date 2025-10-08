"use client";

import { useState, useMemo, useCallback } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { ResultCards } from "@/components/emi/ResultCard";


// Lazy load charts for faster initial paint
const PieChartSection = dynamic(() => import("@/components/emi/PieChartSection"), { ssr: false });
const BarChartSection = dynamic(() => import("@/components/emi/BarChartSection"), { ssr: false });
const LoanTips = dynamic(() => import("@/components/emi/LoanTips"), { ssr: false });
const CTASection = dynamic(() => import("@/components/emi/CTASection"), { ssr: false });
const CalculatorInputs = dynamic(() => import("@/components/emi/CalculatorInputs"), { ssr: false });


const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
  }).format(amount);


const calculateEMI = (loanAmount: number, interestRate: number, tenure: number) => {
  const rate = interestRate / 12 / 100;
  const time = tenure * 12;

  if (rate === 0) {
    const emi = loanAmount / time;
    return { emi, totalInterest: 0, totalAmount: loanAmount };
  }

  const pow = Math.pow(1 + rate, time);
  const emi = (loanAmount * rate * pow) / (pow - 1);
  const totalAmount = emi * time;
  const totalInterest = totalAmount - loanAmount;

  return { emi, totalInterest, totalAmount };
};

export default function EMICalculatorPage() {
  const router = useRouter();

  const [loanAmount, setLoanAmount] = useState(10_00_000);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenure, setTenure] = useState(10);

  const handleLoanChange = useCallback((v: number) => setLoanAmount(v), []);
  const handleRateChange = useCallback((v: number) => setInterestRate(v), []);
  const handleTenureChange = useCallback((v: number) => setTenure(v), []);

  const { emi, totalInterest, totalAmount } = useMemo(
    () => calculateEMI(loanAmount, interestRate, tenure),
    [loanAmount, interestRate, tenure]
  );

  const pieData = useMemo(
    () => [
      { name: "Principal", value: loanAmount, color: "#3B82F6" },
      { name: "Interest", value: totalInterest, color: "#EF4444" },
    ],
    [loanAmount, totalInterest]
  );

  const barData = useMemo(() => {
    const years = Math.min(tenure, 10);
    const result = new Array(years);
    for (let i = 0; i < years; i++) {
      const remainingPrincipal = loanAmount - (loanAmount / tenure) * (i + 1);
      const interest = remainingPrincipal * (interestRate / 100);
      const principal = emi * 12 - interest;
      result[i] = {
        year: `Year ${i + 1}`,
        principal: Math.max(principal, 0),
        interest: Math.max(interest, 0),
      };
    }
    return result;
  }, [loanAmount, interestRate, tenure, emi]);

  const handleNavigate = useCallback(
    (page: "home" | "emi" | "loans" | "contact") =>
      router.push(`/${page === "emi" ? "emi" : page}`),
    [router]
  );

  return (
    <div className="min-h-screen py-12 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
            EMI Calculator
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Plan your loan smarter — calculate EMI, interest, and repayment instantly.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          {/* Left: Inputs */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <CalculatorInputs
                loanAmount={loanAmount}
                setLoanAmount={handleLoanChange}
                interestRate={interestRate}
                setInterestRate={handleRateChange}
                tenure={tenure}
                setTenure={handleTenureChange}
                calculateEMI={() => {}}
              />
            </div>
          </div>

          {/* Right: Results */}
          <div className="lg:col-span-2 space-y-10">
            <ResultCards
              emi={emi}
              totalAmount={totalAmount}
              totalInterest={totalInterest}
              formatCurrency={formatCurrency}
            />

            {/* Charts */}
            <div className="grid md:grid-cols-2 gap-8">
              <PieChartSection pieData={pieData} formatCurrency={formatCurrency} />
              <BarChartSection barData={barData} formatCurrency={formatCurrency} />
            </div>

            <LoanTips />
            <CTASection onNavigate={handleNavigate} />
          </div>
        </div>
      </div>
    </div>
  );
}
