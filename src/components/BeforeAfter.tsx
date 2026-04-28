"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";

/* ── Data ─────────────────────────────────────────────────────────── */
const transformations = [
    {
        problem: "Low ROAS",
        problemDetail: "You're pouring money into Meta & Google Ads, but ROAS is below 2x. Every month is a gamble.",
        solution: "Profitable Ads",
        solutionDetail: "Profitable ad systems with creative testing, audience building, and full-funnel tracking. 3x–5x ROAS consistently.",
        icon: "💸",
        metricBefore: "1.2x",
        metricAfter: "4.1x",
        metricLabel: "ROAS",
    },
    {
        problem: "Poor Conversion",
        problemDetail: "Visitors browse and bounce. Product pages aren't converting — you're paying for traffic you can't keep.",
        solution: "Optimised Funnel",
        solutionDetail: "Product page redesigns, AOV optimisation, checkout flow rebuilt to convert. Every ₹ of traffic earns its keep.",
        icon: "👻",
        metricBefore: "0.7%",
        metricAfter: "2.8%",
        metricLabel: "Conv. Rate",
    },
    {
        problem: "No Retention",
        problemDetail: "Customers buy once and never return. No email flows, no SMS, no loyalty — margins destroyed by CAC.",
        solution: "Repeat Revenue",
        solutionDetail: "Klaviyo flows, SMS campaigns, post-purchase sequences, and loyalty programs that turn buyers into regulars.",
        icon: "🔄",
        metricBefore: "4%",
        metricAfter: "38%",
        metricLabel: "Repeat Rate",
    },
    {
        problem: "Can't Scale",
        problemDetail: "Every time you increase ad spend, margins shrink. Scaling feels like spending more to lose more.",
        solution: "Predictable Growth",
        solutionDetail: "A full-funnel growth engine that scales profitably — ad spend up, margins up, revenue predictable month-over-month.",
        icon: "📉",
        metricBefore: "₹1.8L",
        metricAfter: "₹7.2L",
        metricLabel: "Monthly Rev",
    },
];

/* ── Mini Sparkline ───────────────────────────────────────────────── */
function Sparkline({ rising, inView }: { rising: boolean; inView: boolean }) {
    const risePath = "M0,38 C20,36 40,28 60,20 C80,12 100,7 120,3";
    const flatPath  = "M0,20 C15,30 25,10 40,35 C55,15 70,38 85,18 C100,32 110,25 120,22";
    return (
        <svg viewBox="0 0 120 42" className="w-full h-8" preserveAspectRatio="none">
            <defs>
                <linearGradient id="sp-green" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#5EBB47" />
                    <stop offset="100%" stopColor="#4ADE80" />
                </linearGradient>
            </defs>
            <motion.path
                d={rising ? risePath : flatPath}
                fill="none"
                stroke={rising ? "url(#sp-green)" : "rgba(248,113,113,0.7)"}
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="200"
                initial={{ strokeDashoffset: 200 }}
                animate={inView ? { strokeDashoffset: 0 } : {}}
                transition={{ delay: rising ? 1.0 : 0.6, duration: 1.2, ease: "easeOut" }}
            />
        </svg>
    );
}

/* ── Left – Before Panel ─────────────────────────────────────────── */
function BeforePanel({ inView, active, setActive }: {
    inView: boolean;
    active: number;
    setActive: (i: number) => void;
}) {
    return (
        <motion.div
            className="rounded-2xl overflow-hidden"
            style={{
                background: "linear-gradient(145deg, #1a0a0a, #160808)",
                border: "1.5px solid rgba(239,68,68,0.2)",
                boxShadow: "0 24px 60px rgba(239,68,68,0.07)",
            }}
            initial={{ opacity: 0, x: -36 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: "easeOut" }}>

            {/* Header bar */}
            <div className="flex items-center gap-2 px-5 py-3.5"
                style={{ borderBottom: "1px solid rgba(239,68,68,0.12)", background: "rgba(239,68,68,0.05)" }}>
                <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ background: "rgba(248,113,113,0.8)" }} />
                    <div className="w-2.5 h-2.5 rounded-full opacity-30" style={{ background: "#F59E0B" }} />
                    <div className="w-2.5 h-2.5 rounded-full opacity-20" style={{ background: "#22C55E" }} />
                </div>
                <span className="text-[10px] font-mono ml-2 flex-1" style={{ color: "rgba(255,255,255,0.3)" }}>
                    before-growtix.shopify.com
                </span>
                <span className="text-[9px] font-bold px-2 py-0.5 rounded"
                    style={{ color: "#F87171", background: "rgba(248,113,113,0.1)", border: "1px solid rgba(248,113,113,0.2)" }}>
                    ● STRUGGLING
                </span>
            </div>

            {/* Revenue summary */}
            <div className="px-5 pt-5 pb-3">
                <p className="text-[10px] font-bold uppercase tracking-widest mb-1" style={{ color: "rgba(248,113,113,0.5)" }}>
                    Monthly Revenue
                </p>
                <div className="flex items-end gap-3">
                    <p className="text-3xl font-bold text-white">₹1,80,000</p>
                    <p className="text-xs mb-1" style={{ color: "#F87171" }}>↓ −12% vs last month</p>
                </div>
                <div className="mt-3">
                    <Sparkline rising={false} inView={inView} />
                </div>
            </div>

            {/* Problem cards */}
            <div className="px-4 pb-5 space-y-2">
                {transformations.map((t, i) => (
                    <motion.button
                        key={i}
                        onClick={() => setActive(i)}
                        className="w-full text-left rounded-xl px-4 py-3.5 transition-all duration-300"
                        style={{
                            background: active === i ? "rgba(248,113,113,0.1)" : "rgba(255,255,255,0.02)",
                            border: `1px solid ${active === i ? "rgba(248,113,113,0.3)" : "rgba(255,255,255,0.05)"}`,
                        }}
                        initial={{ opacity: 0, y: 14 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.3 + i * 0.1 }}>
                        <div className="flex items-start gap-3">
                            <span className="text-base mt-0.5">{t.icon}</span>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-0.5">
                                    <span className="text-[10px] font-bold" style={{ color: "#F87171" }}>✕</span>
                                    <span className="text-sm font-bold text-white">{t.problem}</span>
                                    {/* Metric pill */}
                                    <span className="ml-auto text-[10px] font-mono px-2 py-0.5 rounded"
                                        style={{ color: "#F87171", background: "rgba(248,113,113,0.1)" }}>
                                        {t.metricLabel}: {t.metricBefore}
                                    </span>
                                </div>
                                <AnimatePresence>
                                    {active === i && (
                                        <motion.p className="text-xs leading-relaxed mt-1"
                                            style={{ color: "rgba(255,255,255,0.5)" }}
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: "auto" }}
                                            exit={{ opacity: 0, height: 0 }}
                                            transition={{ duration: 0.25 }}>
                                            {t.problemDetail}
                                        </motion.p>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    </motion.button>
                ))}
            </div>

            {/* Red vignette */}
            <div className="absolute inset-0 pointer-events-none"
                style={{ background: "radial-gradient(circle at 50% 0%, rgba(239,68,68,0.06), transparent 65%)" }} />
        </motion.div>
    );
}

/* ── Right – After Panel ─────────────────────────────────────────── */
function AfterPanel({ inView, active, setActive }: {
    inView: boolean;
    active: number;
    setActive: (i: number) => void;
}) {
    return (
        <motion.div
            className="rounded-2xl overflow-hidden"
            style={{
                background: "linear-gradient(145deg, #050f1a, #091523)",
                border: "1.5px solid rgba(94,187,71,0.25)",
                boxShadow: "0 24px 60px rgba(94,187,71,0.09)",
            }}
            initial={{ opacity: 0, x: 36 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.12 }}>

            {/* Header bar */}
            <div className="flex items-center gap-2 px-5 py-3.5"
                style={{ borderBottom: "1px solid rgba(94,187,71,0.12)", background: "rgba(94,187,71,0.04)" }}>
                <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full opacity-30" style={{ background: "#EF4444" }} />
                    <div className="w-2.5 h-2.5 rounded-full opacity-40" style={{ background: "#F59E0B" }} />
                    <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#22C55E" }} />
                </div>
                <span className="text-[10px] font-mono ml-2 flex-1" style={{ color: "rgba(255,255,255,0.3)" }}>
                    after-growtix.shopify.com
                </span>
                <span className="text-[9px] font-bold px-2 py-0.5 rounded"
                    style={{ color: "#4ADE80", background: "rgba(74,222,128,0.08)", border: "1px solid rgba(74,222,128,0.2)" }}>
                    ● SCALING
                </span>
            </div>

            {/* Revenue summary */}
            <div className="px-5 pt-5 pb-3">
                <p className="text-[10px] font-bold uppercase tracking-widest mb-1" style={{ color: "rgba(94,187,71,0.5)" }}>
                    Monthly Revenue
                </p>
                <div className="flex items-end gap-3">
                    <motion.p className="text-3xl font-bold text-white"
                        initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 1.3 }}>
                        ₹7,20,000
                    </motion.p>
                    <p className="text-xs mb-1" style={{ color: "#4ADE80" }}>↑ +300% in 90 days</p>
                </div>
                <div className="mt-3">
                    <Sparkline rising={true} inView={inView} />
                </div>
            </div>

            {/* Solution cards */}
            <div className="px-4 pb-5 space-y-2">
                {transformations.map((t, i) => (
                    <motion.button
                        key={i}
                        onClick={() => setActive(i)}
                        className="w-full text-left rounded-xl px-4 py-3.5 transition-all duration-300"
                        style={{
                            background: active === i ? "rgba(94,187,71,0.1)" : "rgba(255,255,255,0.02)",
                            border: `1px solid ${active === i ? "rgba(94,187,71,0.3)" : "rgba(255,255,255,0.05)"}`,
                        }}
                        initial={{ opacity: 0, y: 14 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.45 + i * 0.1 }}>
                        <div className="flex items-start gap-3">
                            <span className="text-base mt-0.5">✅</span>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-0.5">
                                    <span className="text-sm font-bold text-white">{t.solution}</span>
                                    {/* Metric pill */}
                                    <span className="ml-auto text-[10px] font-mono px-2 py-0.5 rounded"
                                        style={{ color: "#4ADE80", background: "rgba(74,222,128,0.08)" }}>
                                        {t.metricLabel}: {t.metricAfter}
                                    </span>
                                </div>
                                <AnimatePresence>
                                    {active === i && (
                                        <motion.p className="text-xs leading-relaxed mt-1"
                                            style={{ color: "rgba(255,255,255,0.55)" }}
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: "auto" }}
                                            exit={{ opacity: 0, height: 0 }}
                                            transition={{ duration: 0.25 }}>
                                            {t.solutionDetail}
                                        </motion.p>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    </motion.button>
                ))}
            </div>

            {/* Green glow */}
            <div className="absolute inset-0 pointer-events-none"
                style={{ background: "radial-gradient(circle at 50% 0%, rgba(94,187,71,0.06), transparent 65%)" }} />
        </motion.div>
    );
}

/* ── Main Export ──────────────────────────────────────────────────── */
export default function BeforeAfter() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-80px" });
    const [active, setActive] = useState(0);

    return (
        <section ref={ref} className="section relative overflow-hidden"
            style={{ background: "#07101d" }}>

            {/* Subtle noise texture */}
            <div className="absolute inset-0 opacity-[0.025] pointer-events-none"
                style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")" }} />

            {/* Gradient blobs */}
            <div className="absolute top-1/2 -translate-y-1/2 -left-32 w-96 h-96 rounded-full pointer-events-none"
                style={{ background: "rgba(239,68,68,0.04)", filter: "blur(70px)" }} />
            <div className="absolute top-1/2 -translate-y-1/2 -right-32 w-96 h-96 rounded-full pointer-events-none"
                style={{ background: "rgba(94,187,71,0.05)", filter: "blur(70px)" }} />

            <div className="container relative z-10">

                {/* ── Section header ─────────────────────── */}
                <div className="text-center mb-10">

                    {/* Case study hook */}
                    <motion.div
                        className="inline-flex items-center gap-3 mb-6 px-4 py-2 rounded-full"
                        style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.10)" }}
                        initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.5 }}>
                        <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: "#4ADE80", boxShadow: "0 0 8px rgba(74,222,128,0.6)" }} />
                        <span className="text-xs font-semibold" style={{ color: "rgba(255,255,255,0.6)", letterSpacing: "0.04em" }}>
                            CASE STUDY
                        </span>
                        <span className="w-px h-3 self-center" style={{ background: "rgba(255,255,255,0.15)" }} />
                        <span className="text-xs font-bold" style={{ color: "rgba(255,255,255,0.85)" }}>
                            D2C Skincare Brand · India
                        </span>
                    </motion.div>

                    {/* Main headline */}
                    <motion.h2 className="text-4xl md:text-5xl font-bold mb-4"
                        initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.1 }}>
                        <span style={{ color: "#FFFFFF" }}>From ₹1.8L → ₹7.2L </span>
                        <span className="text-gradient-green">in 90 Days</span>
                    </motion.h2>

                    <motion.p className="text-base max-w-xl mx-auto mb-8" style={{ color: "rgba(255,255,255,0.60)" }}
                        initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.25 }}>
                        Same store. Same products. Completely different trajectory.{" "}
                        <span style={{ color: "rgba(255,255,255,0.35)" }}>Tap any row to see the detail.</span>
                    </motion.p>

                    {/* ── Big central transformation stat ── */}
                    <motion.div
                        className="inline-flex flex-col sm:flex-row items-center gap-4 sm:gap-8 px-8 py-5 rounded-2xl mb-2"
                        style={{
                            background: "linear-gradient(135deg, rgba(239,68,68,0.07), rgba(94,187,71,0.07))",
                            border: "1px solid rgba(255,255,255,0.08)",
                            boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
                        }}
                        initial={{ opacity: 0, scale: 0.95 }} animate={inView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ delay: 0.35, duration: 0.5 }}>

                        <div className="text-center">
                            <p className="text-[10px] uppercase tracking-widest mb-1" style={{ color: "rgba(255,255,255,0.35)" }}>Before</p>
                            <p className="text-3xl md:text-4xl font-bold font-mono" style={{ color: "#F87171" }}>₹1.8L</p>
                            <p className="text-[10px] mt-0.5" style={{ color: "rgba(255,255,255,0.3)" }}>monthly revenue</p>
                        </div>

                        <div className="flex flex-col items-center gap-2">
                            <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none">
                                <path d="M4 16h24M20 8l8 8-8 8" stroke="#5EBB47" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <span className="text-2xl md:text-3xl font-black" style={{ color: "#4ADE80" }}>+300%</span>
                            <span className="text-xs font-bold px-2 py-0.5 rounded-full"
                                style={{ color: "#4ADE80", background: "rgba(74,222,128,0.10)", border: "1px solid rgba(74,222,128,0.2)" }}>
                                in 90 Days
                            </span>
                        </div>

                        <div className="text-center">
                            <p className="text-[10px] uppercase tracking-widest mb-1" style={{ color: "rgba(255,255,255,0.35)" }}>After</p>
                            <p className="text-3xl md:text-4xl font-bold font-mono" style={{ color: "#4ADE80" }}>₹7.2L</p>
                            <p className="text-[10px] mt-0.5" style={{ color: "rgba(255,255,255,0.3)" }}>monthly revenue</p>
                        </div>
                    </motion.div>
                </div>

                {/* ── Column labels ──────────────────────── */}
                <motion.div className="grid lg:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto mb-3"
                    initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.35 }}>
                    <div className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0"
                            style={{ background: "rgba(248,113,113,0.12)", color: "#F87171", border: "1px solid rgba(248,113,113,0.25)" }}>
                            ✕
                        </span>
                        <span className="text-sm font-bold" style={{ color: "#F87171" }}>Before — Stuck &amp; Bleeding</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0"
                            style={{ background: "rgba(74,222,128,0.1)", color: "#4ADE80", border: "1px solid rgba(74,222,128,0.22)" }}>
                            ✓
                        </span>
                        <span className="text-sm font-bold" style={{ color: "#4ADE80" }}>After Growtix — Scaling Profitably</span>
                    </div>
                </motion.div>

                {/* ── The two panels ─────────────────────── */}
                <div className="relative grid lg:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
                    <div className="hidden lg:block absolute inset-y-0 left-1/2 -translate-x-1/2 w-px pointer-events-none"
                        style={{ background: "linear-gradient(to bottom, transparent, rgba(255,255,255,0.07), transparent)" }} />
                    <BeforePanel inView={inView} active={active} setActive={setActive} />
                    <AfterPanel  inView={inView} active={active} setActive={setActive} />
                </div>



                {/* ── Insight line ───────────────────────── */}
                <motion.div className="mt-10 max-w-2xl mx-auto text-center"
                    initial={{ opacity: 0, y: 12 }} animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 1.0 }}>
                    <p className="text-base md:text-lg font-medium" style={{ color: "rgba(255,255,255,0.75)", lineHeight: 1.6 }}>
                        &ldquo;Most Shopify stores don&apos;t need more traffic.
                        <br />
                        <span className="text-gradient-green font-bold">They need a better growth system.</span>&rdquo;
                    </p>
                </motion.div>



                {/* ── CTA ────────────────────────────────── */}
                <motion.div className="mt-10 text-center"
                    initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 1.2 }}>
                    <p className="mb-5 text-sm" style={{ color: "rgba(255,255,255,0.45)" }}>
                        We&apos;ll audit your entire store and funnel — <strong style={{ color: "rgba(255,255,255,0.7)" }}>for free</strong> — and show you exactly where you&apos;re losing revenue.
                    </p>
                    <a href="/free-audit" className="btn btn-primary px-8 py-3.5">
                        <span>Get My Free Growth Audit</span>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </a>
                    <p className="mt-3 text-xs" style={{ color: "rgba(255,255,255,0.2)" }}>
                        Free · No obligation · Response within 24 hours
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
