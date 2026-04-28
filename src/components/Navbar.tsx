"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import GrowtixLogo from "@/components/GrowtixLogo";


export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        setIsMobileMenuOpen(false);
        if (href.startsWith("#")) {
            e.preventDefault();
            setTimeout(() => {
                document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
            }, 100);
        }
    };

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "py-3" : "py-4"}`}
            style={{
                background: isScrolled ? "rgba(255,255,255,0.97)" : "transparent",
                backdropFilter: isScrolled ? "blur(20px)" : "none",
                borderBottom: isScrolled ? "1px solid rgba(17,24,39,0.08)" : "none",
                boxShadow: isScrolled ? "0 2px 24px rgba(0,0,0,0.07)" : "none",
            }}
        >
            <div className="container flex items-center justify-between">

                {/* Logo + tagline badge */}
                <Link href="/" className="flex items-center gap-3">
                    <GrowtixLogo
                        size={44}
                        theme={isScrolled ? "dark" : "light"}
                        animate={false}
                    />

                    {/* Pill badge — desktop only */}
                    <span
                        className="hidden lg:inline-flex items-center gap-1.5 text-[11px] font-semibold px-3 py-1 rounded-full select-none"
                        style={{
                            background: isScrolled ? "rgba(94,187,71,0.08)" : "rgba(94,187,71,0.14)",
                            color: isScrolled ? "#2e8018" : "rgba(255,255,255,0.82)",
                            border: `1px solid ${isScrolled ? "rgba(94,187,71,0.22)" : "rgba(94,187,71,0.38)"}`,
                            letterSpacing: "0.025em",
                        }}
                    >
                        Shopify Growth Engine by Speedocode Systems
                    </span>
                </Link>

                {/* Right — See Results + Book CTA */}
                <div className="hidden md:flex items-center gap-3">
                    <a
                        href="#results"
                        className="text-sm font-medium px-4 py-2.5 rounded-full transition-all"
                        style={{
                            color: isScrolled ? "var(--text-body)" : "rgba(255,255,255,0.78)",
                            border: `1px solid ${isScrolled ? "rgba(17,24,39,0.12)" : "rgba(255,255,255,0.18)"}`,
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.color = isScrolled ? "var(--green-700)" : "#FFFFFF";
                            e.currentTarget.style.background = isScrolled ? "rgba(94,187,71,0.06)" : "rgba(255,255,255,0.08)";
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.color = isScrolled ? "var(--text-body)" : "rgba(255,255,255,0.78)";
                            e.currentTarget.style.background = "transparent";
                        }}
                        onClick={(e) => {
                            handleNavClick(e, "#results");
                            window.dispatchEvent(new CustomEvent("reset-carousel"));
                        }}
                    >
                        See Results
                    </a>
                    <Link href="/free-audit" className="btn btn-primary py-2.5 px-5 text-sm">
                        Book Growth Audit
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </Link>
                </div>

                {/* Hamburger */}
                <button
                    className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    <motion.span
                        className="w-6 h-0.5 block rounded"
                        style={{ background: isScrolled ? "var(--text-dark)" : "#FFFFFF" }}
                        animate={{ rotate: isMobileMenuOpen ? 45 : 0, y: isMobileMenuOpen ? 6 : 0 }}
                    />
                    <motion.span
                        className="w-6 h-0.5 block rounded"
                        style={{ background: isScrolled ? "var(--text-dark)" : "#FFFFFF" }}
                        animate={{ opacity: isMobileMenuOpen ? 0 : 1 }}
                    />
                    <motion.span
                        className="w-6 h-0.5 block rounded"
                        style={{ background: isScrolled ? "var(--text-dark)" : "#FFFFFF" }}
                        animate={{ rotate: isMobileMenuOpen ? -45 : 0, y: isMobileMenuOpen ? -6 : 0 }}
                    />
                </button>
            </div>

            {/* Mobile menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        className="md:hidden"
                        style={{
                            background: "rgba(255,255,255,0.98)",
                            borderTop: "1px solid rgba(17,24,39,0.08)",
                            boxShadow: "0 8px 24px rgba(0,0,0,0.06)",
                        }}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                    >
                        <div className="container py-5 flex flex-col gap-4">
                            <a
                                href="#results"
                                onClick={(e) => handleNavClick(e, "#results")}
                                className="text-base font-medium transition-colors hover:text-green-600"
                                style={{ color: "var(--text-body)" }}
                            >
                                See Results
                            </a>
                            <Link href="/free-audit" className="btn btn-primary mt-2">Book Growth Audit</Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
