"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useMemo } from "react";
import Image from "next/image";
import { images } from "@/constants/images";

const springTransition = { type: "spring" as const, stiffness: 450, damping: 30 };

const Navbar = () => {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = useMemo(
    () => [
      { href: "/", label: "Home" },
      { href: "/loans", label: "Explore Loans" },
      { href: "/emi", label: "EMI Calculator" },
      { href: "/blog", label: "Blog" },
      { href: "/contact", label: "Contact" },
    ],
    []
  );

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/20 supports-[backdrop-filter]:bg-white/20">
      <nav className="w-full flex items-center justify-between px-4 sm:px-6 py-3 md:py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <Image
            src={images.logo}
            alt="Logo"
            width={40}
            height={40}
            priority
            className="h-10 w-auto group-hover:scale-105 transition-transform duration-200"
          />
          <span className="font-extrabold text-xl sm:text-2xl bg-gradient-to-r from-blue-700 via-violet-900 to-blue-700 bg-clip-text text-transparent group-hover:opacity-85 transition-opacity">
            Access Finmart
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6 relative">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-4 py-2 rounded-md font-medium transition-colors ${
                  isActive
                    ? "text-white"
                    : "text-gray-800 hover:text-blue-700"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeBackground"
                    className="absolute inset-0 rounded-md bg-blue-800"
                    transition={springTransition}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </Link>
            );
          })}
        </div>

        {/* Mobile Toggle */}
        <button
          aria-label="Toggle menu"
          className="md:hidden text-blue-900 p-2 rounded-md hover:bg-gray-100 transition"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobileMenu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden w-full overflow-hidden bg-white shadow-md border-t border-gray-200"
          >
            <div className="flex flex-col px-4 py-4 gap-2">
              {links.map((link, i) => {
                const isActive = pathname === link.href;
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05, type: "spring", stiffness: 300 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`block px-4 py-3 rounded-md text-base font-medium transition-colors ${
                        isActive
                          ? "bg-blue-800 text-white"
                          : "text-gray-800 hover:text-blue-700 hover:bg-gray-100"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
