"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const steps = [
    {
        n: "01",
        title: "Growth Audit",
        description: "We deep-dive your store, ads, funnel, and retention — and pinpoint exactly where you're losing revenue and the highest-leverage opportunities.",
        color: "#5EBB47",
        glow: "rgba(94,187,71,0.2)",
        icon: (
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
        ),
    },
    {
        n: "02",
        title: "Execution",
        description: "We build your growth engine and go live — Ads + CRO + Retention — all optimised and running within the first 30 days.",
        color: "#1F2937",
        glow: "rgba(17,24,39,0.08)",
        icon: (
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
            </svg>
        ),
    },
    {
        n: "03",
        title: "Scale",
        description: "We optimize daily and scale aggressively — more ad spend, higher margins, predictable revenue growth month over month.",
        color: "#22C55E",
        glow: "rgba(34,197,94,0.15)",
        icon: (
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
            </svg>
        ),
    },
];

export default function HowItWorks() {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, margin: "-120px" });
    const [activeStep, setActiveStep] = useState(-1);

    // Progressive step reveal with micro-delays
    useEffect(() => {
        if (!isInView) return;
        const timers = steps.map((_, i) =>
            setTimeout(() => setActiveStep(i), 600 + i * 800)
        );
        return () => timers.forEach(clearTimeout);
    }, [isInView]);

    return (
        <section id="how-it-works" ref={sectionRef} className="section" style={{ background: "var(--bg-white)" }}>
            <div className="absolute inset-x-0 top-0 h-px"
                style={{ background: "linear-gradient(90deg, transparent, rgba(94,187,71,0.3), transparent)" }} />

            <div className="container relative z-10">
                {/* Header */}
                <div className="text-center mb-16">
                    <motion.span className="inline-block text-xs font-bold uppercase tracking-widest mb-4 px-4 py-1.5 rounded-full"
                        style={{ color: "var(--navy-700)", background: "var(--navy-50)", border: "1px solid var(--navy-200)" }}
                        initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                        How It Works
                    </motion.span>
                    <motion.h2 className="text-4xl md:text-5xl font-bold mb-4"
                        initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }} transition={{ delay: 0.1 }}>
                        How Growtix{" "}
                        <span className="text-gradient-green">Scales Your Store</span>
                    </motion.h2>
                    <motion.p className="text-lg max-w-xl mx-auto" style={{ color: "var(--text-body)" }}
                        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                        transition={{ delay: 0.2 }}>
                        A proven 3-step process that delivers real revenue growth — not just reports.
                    </motion.p>

                    {/* Timeline strip */}
                    <motion.div
                        className="mt-8 mx-auto max-w-2xl flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-0 rounded-xl overflow-hidden"
                        style={{ border: "1px solid var(--border-subtle)" }}
                        initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
                        {[
                            { period: "Week 1", action: "Growth Audit", color: "#5EBB47" },
                            { period: "Week 2–4", action: "Fix the Funnel", color: "#1F2937" },
                            { period: "Month 2+", action: "Scale Aggressively", color: "#22C55E" },
                        ].map((t, i) => (
                            <div key={t.period} className="flex-1 px-5 py-4 text-center"
                                style={{
                                    borderRight: i < 2 ? "1px solid var(--border-subtle)" : "none",
                                    background: i === 0 ? "var(--green-50)" : "var(--bg-offwhite)",
                                }}>
                                <p className="text-[10px] font-bold uppercase tracking-widest mb-1" style={{ color: t.color }}>{t.period}</p>
                                <p className="text-sm font-semibold">{t.action}</p>
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* Steps with progressive line */}
                <div className="relative max-w-4xl mx-auto">

                    {/* ── Connecting line (desktop) ──────────────── */}
                    <div className="absolute top-[60px] left-[calc(16.66%+52px)] right-[calc(16.66%+52px)] h-[3px] hidden md:block rounded-full"
                        style={{ background: "var(--border-subtle)" }}>
                        {/* Animated fill */}
                        <motion.div
                            className="absolute inset-y-0 left-0 rounded-full"
                            style={{
                                background: "linear-gradient(90deg, #5EBB47, #1F2937, #22C55E)",
                            }}
                            animate={{
                                width: activeStep >= 2 ? "100%" : activeStep >= 1 ? "50%" : activeStep >= 0 ? "0%" : "0%",
                            }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {steps.map((step, i) => {
                            const isActive = activeStep >= i;
                            return (
                                <motion.div key={step.n}
                                    className="text-center"
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0.3, y: 10 }}
                                    transition={{ duration: 0.6, ease: "easeOut" }}>

                                    {/* Step circle */}
                                    <div className="relative w-[120px] h-[120px] mx-auto mb-6">
                                        {/* Glow ring — only when active */}
                                        <motion.div
                                            className="absolute inset-0 rounded-2xl"
                                            style={{ background: step.glow }}
                                            animate={{
                                                filter: isActive ? "blur(20px)" : "blur(0px)",
                                                opacity: isActive ? 1 : 0,
                                                scale: isActive ? [1, 1.1, 1] : 1,
                                            }}
                                            transition={{
                                                duration: 2,
                                                repeat: activeStep === i ? Infinity : 0,
                                                ease: "easeInOut",
                                            }}
                                        />

                                        {/* Icon container */}
                                        <motion.div
                                            className="relative w-full h-full rounded-2xl flex flex-col items-center justify-center gap-1"
                                            style={{
                                                background: "var(--bg-card)",
                                                boxShadow: isActive ? `0 4px 20px ${step.glow}` : "var(--shadow-card)",
                                            }}
                                            animate={{
                                                borderColor: isActive ? step.color : "var(--border-subtle)",
                                                borderWidth: isActive ? "2px" : "1.5px",
                                                scale: activeStep === i ? 1.05 : 1,
                                            }}
                                            transition={{ duration: 0.4 }}>
                                            <motion.div
                                                style={{ color: step.color }}
                                                animate={{
                                                    scale: activeStep === i ? [1, 1.15, 1] : 1,
                                                }}
                                                transition={{ duration: 1.5, repeat: activeStep === i ? Infinity : 0, ease: "easeInOut" }}>
                                                {step.icon}
                                            </motion.div>
                                            <span className="text-[10px] font-mono" style={{ color: isActive ? step.color : "var(--text-muted)" }}>
                                                {step.n}
                                            </span>
                                        </motion.div>
                                    </div>

                                    <motion.h3
                                        className="text-xl font-bold mb-3"
                                        style={{ color: isActive ? step.color : "var(--text-muted)" }}
                                        animate={{ color: isActive ? step.color : "var(--text-muted)" }}
                                        transition={{ duration: 0.4 }}>
                                        {step.title}
                                    </motion.h3>
                                    <p className="text-sm leading-relaxed max-w-[260px] mx-auto"
                                        style={{ color: "var(--text-body)", opacity: isActive ? 1 : 0.5 }}>
                                        {step.description}
                                    </p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

                {/* CTA */}
                <motion.div className="mt-14 text-center"
                    initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }} transition={{ delay: 0.5 }}>
                    <p className="mb-5 text-sm" style={{ color: "var(--text-muted)" }}>
                        Start with Step 1 — it&apos;s completely free.
                    </p>
                    <a href="/free-audit" className="btn btn-primary px-8 py-3.5">
                        <span>Start With a Free Audit</span>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
