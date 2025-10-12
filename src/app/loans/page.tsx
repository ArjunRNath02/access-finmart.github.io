/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { images } from "@/constants/images";
import {
  Home, User, Building2, Globe, GraduationCap,
  Factory, Folder, Drill, HousePlus, Car,
} from "lucide-react";
import { jsons } from "@/constants/jsons";
import LoanCTA from "@/components/loans/LoanCTA";
import LoanFilters from "@/components/loans/LoanFilters";
import LoanGrid from "@/components/loans/LoanGrid";
import NoResults from "@/components/loans/NoResult";

export default function LoanPage() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const iconMap: Record<string, any> = {
    home: Home, personal: User, business: Building2, nri: Globe,
    professional: Folder, smebusiness: Factory, project: GraduationCap,
    construction: Drill, vehicle: Car, mortgage: HousePlus, rental: HousePlus
  };

  const bannerMap: Record<string, any> = {
    home: images.homeLoan, personal: images.personalLoan, business: images.businessLoan,
    nri: images.nriLoan, professional: images.professionalLoan,
    smebusiness: images.smallBusinessLoan, project: images.projectLoan,
    construction: images.constructionLoan, vehicle: images.vehicleLoan,
    mortgage: images.mortgageLoan, rental: images.rentLoan,
  };

  const loanTypes = useMemo(
    () =>
      jsons.LoanTypeJSON.map((loan) => ({
        ...loan,
        icon: iconMap[loan.id] || User,
        banner: bannerMap[loan.id] || images.banner,
      })),
    []
  );

  const categories = useMemo(
    () => [
      { id: "all", label: "All Loans" },
      { id: "personal", label: "Personal" },
      { id: "business", label: "Business" },
      { id: "nri", label: "NRI" },
      { id: "professional", label: "Professional" },
    ],
    []
  );

  const filteredLoans = useMemo(
    () =>
      loanTypes.filter((loan) => {
        const search = searchTerm.toLowerCase();
        const matchesSearch =
          loan.title.toLowerCase().includes(search) ||
          loan.description.toLowerCase().includes(search);
        const matchesCategory =
          selectedCategory === "all" || loan.category === selectedCategory;
        return matchesSearch && matchesCategory;
      }),
    [loanTypes, searchTerm, selectedCategory]
  );

  return (
    <main className="min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="text-center mb-16">
          <h1 className="text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
            Explore Loan Options
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Find the perfect loan for your goals — our experts prepare your
            portfolio for guaranteed bank approval.
          </p>
        </header>

        {/* Filters */}
        <LoanFilters
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          categories={categories}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />

        {/* Loans */}
        <section className="mt-12">
          {filteredLoans.length > 0 ? (
            <LoanGrid
              loans={filteredLoans}
              onNavigate={(page) => router.push(`/${page}`)}
            />
          ) : (
            <NoResults />
          )}
        </section>

        {/* CTA */}
        <div className="mt-20">
          <LoanCTA
            onNavigate={(page) =>
              router.push(`/${page === "emi" ? "emi" : page}`)
            }
          />
        </div>
      </div>
    </main>
  );
}
