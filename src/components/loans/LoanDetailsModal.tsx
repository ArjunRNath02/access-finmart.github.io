/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import React, { useState, useMemo } from "react";
import ReactDOM from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Info, CheckSquare, CheckCircle, Star, X } from "lucide-react";
import { formatLabel } from "@/libs/formatLabel";

export default function LoanDetailsModal({ loan, onNavigate }: any) {
  const [isOpen, setIsOpen] = useState(false);

  const modalRoot =
    typeof document !== "undefined"
      ? document.getElementById("modal-root") || document.body
      : null;

  const modalBody = useMemo(
    () => (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm"
        onClick={() => setIsOpen(false)}
      >
        <motion.div
          onClick={(e) => e.stopPropagation()}
          initial={{ scale: 0.9, y: 40 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 40 }}
          transition={{ duration: 0.25 }}
          className="bg-white w-[95vw] max-w-4xl p-8 rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto"
        >
          <div className="flex justify-between items-start border-b pb-3 mb-4">
            <h2 className="text-xl font-semibold text-gray-800">
              {loan.title} - Full Details
            </h2>
            <button onClick={() => setIsOpen(false)}>
              <X className="w-5 h-5 text-gray-500 hover:text-gray-700" />
            </button>
          </div>

          <div className="grid sm:grid-cols-3 gap-6 text-sm">
            <div>
              <h4 className="font-bold text-gray-800 mb-2">📄 Documents</h4>
              <ul className="space-y-1">
                {loan.requiredDocuments?.map((d: string, i: number) => (
                  <li key={i} className="flex gap-2">
                    <CheckSquare className="w-4 h-4 text-blue-600" /> {d}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-gray-800 mb-2">✅ Eligibility</h4>
              <ul className="space-y-1">
                {Object.entries(loan.eligibilityCriteria || {}).map(([k, v]: any) => (
                  <li key={k} className="flex gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" /> <strong>{formatLabel(k)}</strong>: {v}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-gray-800 mb-2">⭐ Features</h4>
              <ul className="space-y-1">
                {Object.entries(loan.keyFeatures || {}).map(([k, v]: any) => (
                  <li key={k} className="flex gap-2">
                    <Star className="w-4 h-4 text-yellow-500" /> <strong>{formatLabel(k)}</strong>: {v}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 flex justify-end">
            <Button
              onClick={() => {
                setIsOpen(false);
                onNavigate("contact");
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              Contact Us
            </Button>
          </div>
        </motion.div>
      </motion.div>
    ),
    [loan]
  );

  return (
    <>
      <Button
        variant="outline"
        size="sm"
        onClick={() => setIsOpen(true)}
        className="text-sm flex items-center gap-1"
      >
        <Info className="w-4 h-4" /> Document Check List
      </Button>

      {modalRoot &&
        ReactDOM.createPortal(
          <AnimatePresence>{isOpen && modalBody}</AnimatePresence>,
          modalRoot
        )}
    </>
  );
}
