"use client";

import { motion } from "framer-motion";


const particles = Array.from({ length: 14 }, (_, i) => ({
    id: i,
    x: `${(i * 17 + 5) % 100}%`,
    y: `${(i * 29 + 11) % 100}%`,
    size: (i % 3) + 1.5,
    delay: (i * 0.4) % 5,
    dur: 5 + (i % 4),
}));

const trustStats = [
    { value: "₹5Cr+", label: "Revenue Generated for Shopify Brands" },
    { value: "3.2x", label: "Avg ROAS Delivered" },
    { value: "40+", label: "Shopify Brands Scaled" },
];

const microTrust = [
    "No long-term contracts",
    "Performance-focused",
    "For brands doing ₹1L+/month",
];

export default function Hero() {
    return (
        <section className="relative overflow-hidden" style={{ minHeight: "100svh" }}>

            {/* ── Deep Navy Gradient Background ─────────────────── */}
            <div className="absolute inset-0"
                style={{ background: "linear-gradient(145deg, #0A0F1C 0%, #0F1629 40%, #151B30 100%)" }} />

            {/* ── Subtle grid ────────────── */}
            <div className="absolute inset-0 blueprint-grid" />

            {/* ── Glow orbs ─────────────────────────── */}
            <div className="absolute inset-0 pointer-events-none">
                <motion.div className="absolute -top-40 -left-32 w-[700px] h-[700px] rounded-full"
                    style={{ background: "radial-gradient(circle, rgba(94,187,71,0.08) 0%, transparent 60%)" }}
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }} />
                <motion.div className="absolute top-1/3 right-0 w-[500px] h-[500px] rounded-full"
                    style={{ background: "radial-gradient(circle, rgba(94,187,71,0.06) 0%, transparent 65%)" }}
                    animate={{ scale: [1, 1.15, 1] }}
                    transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 4 }} />
                <motion.div className="absolute -bottom-48 left-1/3 w-[600px] h-[600px] rounded-full"
                    style={{ background: "radial-gradient(circle, rgba(255,255,255,0.03) 0%, transparent 65%)" }}
                    animate={{ scale: [1, 1.08, 1] }}
                    transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 2 }} />
            </div>

            {/* ── Floating particles ───────────────────────────── */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {particles.map((p) => (
                    <motion.div key={p.id} className="absolute rounded-full"
                        style={{
                            left: p.x, top: p.y, width: p.size, height: p.size,
                            background: p.id % 3 === 0 ? "rgba(94,187,71,0.6)" : "rgba(255,255,255,0.25)"
                        }}
                        animate={{ y: [0, -50, 0], opacity: [0, 0.8, 0] }}
                        transition={{ duration: p.dur, repeat: Infinity, delay: p.delay, ease: "easeInOut" }} />
                ))}
            </div>

            {/* ── SVG geometric art — top right ───────────────── */}
            <div className="absolute top-0 right-0 w-[480px] h-[480px] pointer-events-none overflow-hidden opacity-40">
                <svg viewBox="0 0 480 480" fill="none" className="w-full h-full">
                    <circle cx="320" cy="160" r="220" stroke="rgba(255,255,255,0.04)" strokeWidth="0.8" />
                    <circle cx="320" cy="160" r="155" stroke="rgba(94,187,71,0.1)" strokeWidth="0.6" strokeDasharray="5 8" />
                    <circle cx="320" cy="160" r="90" stroke="rgba(94,187,71,0.12)" strokeWidth="0.8" />
                    <circle cx="320" cy="160" r="40" stroke="rgba(255,255,255,0.06)" strokeWidth="0.8" strokeDasharray="3 4" />
                    {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                        <line key={deg} x1="320" y1="160"
                            x2={320 + 220 * Math.cos((deg * Math.PI) / 180)}
                            y2={160 + 220 * Math.sin((deg * Math.PI) / 180)}
                            stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
                    ))}
                    {[30, 120, 210, 300].map((deg) => (
                        <circle key={deg} r="3" fill="rgba(94,187,71,0.5)"
                            cx={320 + 155 * Math.cos((deg * Math.PI) / 180)}
                            cy={160 + 155 * Math.sin((deg * Math.PI) / 180)} />
                    ))}
                </svg>
            </div>

            {/* ── Main content ─────────────────────────────────── */}
            <div className="relative z-10 container flex flex-col items-center justify-center text-center gap-12"
                style={{ paddingTop: "clamp(120px, 15vh, 160px)", paddingBottom: "clamp(80px, 10vh, 120px)" }}>

                {/* Text & CTAs */}
                <div className="flex flex-col items-center w-full max-w-4xl mx-auto">



                    {/* ── Headline ─────────────────────────────── */}
                    <motion.h1
                        className="text-4xl md:text-5xl lg:text-[3.6rem] font-bold mb-6 leading-[1.22]"
                        style={{ color: "#FFFFFF", letterSpacing: "-0.02em" }}
                        initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.1 }}>

                        {/* Line 1 — the outcome */}
                        <span className="block">
                            Scale Your Shopify Store to{" "}
                            <span className="text-gradient-green">₹10L+/Month</span>
                        </span>

                        {/* Line 2 — the positioning */}
                        <span className="relative block mt-2" style={{ color: "#FFFFFF", fontWeight: 700 }}>
                            With a Dedicated Growth Partner
                            <motion.span className="absolute -bottom-2 left-0 right-0 h-[2px]"
                                style={{ background: "linear-gradient(90deg, transparent, var(--green-400), transparent)", transformOrigin: "center" }}
                                initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
                                transition={{ duration: 1, delay: 0.9 }} />
                        </span>
                    </motion.h1>

                    {/* ── Subheadline ──────────────────────────── */}
                    <motion.p
                        className="text-lg md:text-xl mb-10 leading-[1.75] max-w-2xl mx-auto"
                        style={{ color: "rgba(255,255,255,0.68)", letterSpacing: "0.01em" }}
                        initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.25 }}>
                        We build and operate your entire growth engine —
                        increasing <strong style={{ color: "rgba(255,255,255,0.9)" }}>ROAS</strong>,{" "}
                        <strong style={{ color: "rgba(255,255,255,0.9)" }}>AOV</strong>, and{" "}
                        <strong style={{ color: "rgba(255,255,255,0.9)" }}>repeat purchases</strong>.
                    </motion.p>

                    {/* ── CTAs ─────────────────────────────────── */}
                    <motion.div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
                        initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.5 }}>
                        <a href="/free-audit" className="btn btn-primary animate-pulse-glow text-base md:text-lg px-8 py-[1.1rem] w-full sm:w-auto text-center flex items-center justify-center">
                            <span>Book a Free Growth Audit</span>
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </a>
                        <a href="#results" className="btn btn-outline-white text-base md:text-lg px-8 py-[1.1rem] w-full sm:w-auto text-center"
                            onClick={() => window.dispatchEvent(new CustomEvent("reset-carousel"))}>
                            See Our Results
                        </a>
                    </motion.div>



                    {/* ── Micro-trust ticks ────────────────────── */}
                    <motion.div
                        className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                        transition={{ delay: 0.9 }}>
                        {microTrust.map((t) => (
                            <span key={t} className="flex items-center gap-1.5 text-xs"
                                style={{ color: "rgba(255,255,255,0.50)" }}>
                                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                                    <circle cx="6" cy="6" r="5.5" stroke="rgba(94,187,71,0.5)" />
                                    <path d="M3.5 6l1.8 1.8L8.5 4.5" stroke="#5EBB47" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                                {t}
                            </span>
                        ))}
                    </motion.div>
                </div>

                {/* ── Proof Strip ── */}
                <motion.div
                    className="w-full max-w-2xl mx-auto mt-2"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    transition={{ delay: 1.1 }}>
                    <div className="flex items-center justify-center gap-3 px-5 py-3 rounded-full"
                        style={{
                            background: "rgba(94,187,71,0.08)",
                            border: "1px solid rgba(94,187,71,0.22)",
                        }}>

                        <p className="text-sm font-semibold text-center" style={{ color: "rgba(255,255,255,0.85)" }}>
                            ₹2L → ₹8L in 60 days &nbsp;|&nbsp; 40+ Shopify Brands Scaled
                        </p>
                    </div>
                </motion.div>

                {/* ── Trust Stats Row ── */}
                <motion.div
                    className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full max-w-3xl mx-auto mt-4"
                    initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.7 }}>
                    {trustStats.map((stat, i) => (
                        <div key={i} className="text-center px-6 py-5 rounded-2xl"
                            style={{
                                background: "rgba(255,255,255,0.04)",
                                border: "1px solid rgba(255,255,255,0.08)",
                                backdropFilter: "blur(8px)",
                            }}>
                            <p className="text-3xl md:text-4xl font-bold text-gradient-green mb-1">{stat.value}</p>
                            <p className="text-sm" style={{ color: "rgba(255,255,255,0.55)" }}>{stat.label}</p>
                        </div>
                    ))}
                </motion.div>

                {/* Scroll indicator */}
                <motion.div className="mt-10 flex flex-col items-center gap-2"
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
                    <span className="text-[10px] uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.25)" }}>Scroll</span>
                    <div className="w-5 h-9 rounded-full flex justify-center pt-1.5"
                        style={{ border: "1.5px solid rgba(255,255,255,0.15)" }}>
                        <motion.div className="w-1 h-2 rounded-full" style={{ background: "var(--green-400)" }}
                            animate={{ y: [0, 14, 0], opacity: [1, 0, 1] }}
                            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }} />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
