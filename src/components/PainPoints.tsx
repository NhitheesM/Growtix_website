"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const problems = [
    { problem: "Low ROAS", solution: "Profitable ads", emoji: "💸" },
    { problem: "Poor conversion", solution: "Optimized funnel", emoji: "👻" },
    { problem: "No retention", solution: "Repeat revenue", emoji: "🔄" },
    { problem: "Can't scale", solution: "Predictable growth", emoji: "📉" },
];

const painDetails = [
    "You're pouring money into Meta & Google Ads, but your ROAS is below 2x. Every month feels like a gamble.",
    "Your store gets visitors, but they browse and bounce. Product pages aren't converting.",
    "No email flows, no SMS, no loyalty. Customers buy once and never return — destroying margins.",
    "Every time you increase ad spend, margins shrink. Scaling just means spending more to lose more.",
];

export default function ProblemSection() {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, margin: "-150px" });
    const [showSolutions, setShowSolutions] = useState(false);

    // After problems appear, transition to solutions
    useEffect(() => {
        if (!isInView) return;
        const timer = setTimeout(() => setShowSolutions(true), 2800);
        return () => clearTimeout(timer);
    }, [isInView]);

    return (
        <section ref={sectionRef} className="section" style={{ background: "var(--bg-offwhite)" }}>
            <div className="absolute inset-x-0 top-0 h-px"
                style={{ background: "linear-gradient(90deg, transparent, rgba(94,187,71,0.3), transparent)" }} />

            <div className="container relative z-10">
                {/* Header */}
                <div className="text-center mb-16">
                    <motion.span className="inline-block text-xs font-bold uppercase tracking-widest mb-4 px-4 py-1.5 rounded-full"
                        style={{
                            color: showSolutions ? "var(--green-700)" : "var(--orange-500)",
                            background: showSolutions ? "var(--green-50)" : "rgba(249,115,22,0.08)",
                            border: `1px solid ${showSolutions ? "var(--green-200)" : "rgba(249,115,22,0.2)"}`,
                            transition: "all 0.6s ease",
                        }}
                        initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                        {showSolutions ? "Here's How We Fix It" : "Sound Familiar?"}
                    </motion.span>
                    <motion.h2 className="text-4xl md:text-5xl font-bold mb-4"
                        initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                        transition={{ delay: 0.1 }}>
                        {showSolutions ? (
                            <>Your Store, <span className="text-gradient-green">After Growtix</span></>
                        ) : (
                            <>Your Shopify Store Is <span className="text-gradient-orange">Bleeding Revenue</span></>
                        )}
                    </motion.h2>
                    <motion.p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--text-body)" }}
                        initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                        transition={{ delay: 0.2 }}>
                        {showSolutions
                            ? "Every problem has a proven system behind it. Here's what changes."
                            : "Most Shopify brands leave 40-60% of their potential revenue on the table."
                        }
                    </motion.p>
                </div>

                {/* ── Problem → Solution Cards ─────────────────── */}
                <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
                    {problems.map((p, i) => (
                        <motion.div key={i}
                            className="relative rounded-2xl p-8 cursor-default overflow-hidden"
                            style={{
                                background: "#FFFFFF",
                                border: `2px solid ${showSolutions ? "rgba(94,187,71,0.25)" : "rgba(239,68,68,0.15)"}`,
                                boxShadow: showSolutions
                                    ? "0 4px 24px rgba(94,187,71,0.08)"
                                    : "0 4px 24px rgba(239,68,68,0.04)",
                                transition: "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
                                transitionDelay: `${i * 150}ms`,
                            }}
                            initial={{ opacity: 0, y: 28 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.12 }}>

                            {/* Background tint transition */}
                            <div className="absolute inset-0 transition-opacity duration-700 pointer-events-none"
                                style={{
                                    background: showSolutions
                                        ? "linear-gradient(135deg, rgba(94,187,71,0.03), transparent)"
                                        : "linear-gradient(135deg, rgba(239,68,68,0.02), transparent)",
                                    transitionDelay: `${i * 150}ms`,
                                }} />

                            <div className="relative z-10">
                                {/* Status badge */}
                                <div className="flex items-center gap-3 mb-4">
                                    <motion.div
                                        className="w-10 h-10 rounded-full flex items-center justify-center text-xl"
                                        animate={{
                                            scale: showSolutions ? [1, 1.1, 1] : 1,
                                        }}
                                        transition={{ duration: 0.5, delay: i * 0.1 }}>
                                        {showSolutions ? "✅" : "❌"}
                                    </motion.div>
                                    <div>
                                        <motion.h3
                                            className="text-xl font-bold"
                                            style={{
                                                color: showSolutions ? "var(--green-700)" : "var(--text-dark)",
                                                transition: "color 0.6s ease",
                                            }}
                                            key={showSolutions ? "solution" : "problem"}>
                                            {showSolutions ? p.solution : p.problem}
                                        </motion.h3>
                                    </div>
                                </div>

                                {/* Detail text */}
                                <p className="text-sm leading-relaxed" style={{ color: "var(--text-body)" }}>
                                    {showSolutions
                                        ? `We replace "${p.problem.toLowerCase()}" with a system that delivers ${p.solution.toLowerCase()} — consistently and profitably.`
                                        : painDetails[i]
                                    }
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Toggle hint */}
                <motion.div className="mt-8 text-center"
                    initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.5 }}>
                    <button
                        onClick={() => setShowSolutions(!showSolutions)}
                        className="text-sm font-medium px-4 py-2 rounded-full transition-all"
                        style={{
                            color: showSolutions ? "var(--orange-500)" : "var(--green-600)",
                            background: showSolutions ? "rgba(249,115,22,0.06)" : "var(--green-50)",
                            border: `1px solid ${showSolutions ? "rgba(249,115,22,0.2)" : "var(--green-200)"}`,
                        }}>
                        {showSolutions ? "← See the problems" : "See the solutions →"}
                    </button>
                </motion.div>

                {/* Bridge CTA */}
                <motion.div className="mt-10 text-center"
                    initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }} transition={{ delay: 0.6 }}>
                    <p className="mb-5 text-base" style={{ color: "var(--text-body)" }}>
                        We&apos;ll audit your entire store and funnel — <strong>for free</strong> — and show you exactly where you&apos;re losing revenue.
                    </p>
                    <a href="/free-audit" className="btn btn-primary px-8 py-3.5">
                        <span>Get My Free Growth Audit</span>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
