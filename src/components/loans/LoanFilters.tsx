/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import React, { memo, useMemo } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface LoanFiltersProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  categories: { id: string; label: string }[];
  selectedCategory: string;
  setSelectedCategory: (id: string) => void;
}

function LoanFilters({
  searchTerm,
  setSearchTerm,
  categories,
  selectedCategory,
  setSelectedCategory,
}: LoanFiltersProps) {
  const categoryButtons = useMemo(
    () =>
      categories.map((category, index) => (
        <motion.div
          key={category.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
        >
          <Button
            variant={selectedCategory === category.id ? "default" : "outline"}
            onClick={() => setSelectedCategory(category.id)}
            className={`px-4 py-2 rounded-full transition-all ${
              selectedCategory === category.id
                ? "bg-blue-600 text-white shadow-md"
                : "text-gray-700 border-gray-300 hover:border-blue-400"
            }`}
          >
            {category.label}
          </Button>
        </motion.div>
      )),
    [categories, selectedCategory]
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col sm:flex-row items-center justify-between gap-6"
    >
      {/* Search */}
      <div className="relative w-full sm:w-1/2">
        <Search className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
        <Input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search for loans..."
          className="pl-10 h-11 rounded-full border-gray-300 focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Categories */}
      <div className="flex flex-wrap justify-center sm:justify-end gap-3 w-full sm:w-auto">
        {categoryButtons}
      </div>
    </motion.div>
  );
}

export default memo(LoanFilters);
