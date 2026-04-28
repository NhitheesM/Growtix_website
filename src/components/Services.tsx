"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const pillars = [
    {
        number: "01",
        title: "Acquisition",
        tagline: "Drive profitable traffic",
        microResult: "→ Identify 3–5 high-ROI ad opportunities",
        proof: "Avg. 3.5x ROAS achieved",
        flowLabel: "Traffic",
        color: "#5EBB47",
        glow: "rgba(94,187,71,0.12)",
        border: "rgba(94,187,71,0.25)",
        items: ["Meta Ads (Facebook & Instagram)", "Google Ads & Shopping", "Creative testing & iteration", "Audience building & lookalikes"],
        icon: (
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
            </svg>
        ),
    },
    {
        number: "02",
        title: "Conversion",
        tagline: "Turn visitors into buyers",
        microResult: "→ Lift conversion rate, reduce bounce & cart drop",
        proof: "Avg. +1.8% CVR uplift",
        flowLabel: "Store",
        color: "#1F2937",
        glow: "rgba(17,24,39,0.06)",
        border: "rgba(17,24,39,0.15)",
        items: ["Landing page optimization", "Product page redesign", "AOV optimization (bundles, upsells)", "Checkout flow optimization"],
        icon: (
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
            </svg>
        ),
    },
    {
        number: "03",
        title: "Retention",
        tagline: "Make customers come back",
        microResult: "→ Increase LTV, repeat rate & referrals",
        proof: "Avg. repeat rate 34%+",
        flowLabel: "Repeat Customers",
        color: "#22C55E",
        glow: "rgba(34,197,94,0.1)",
        border: "rgba(34,197,94,0.22)",
        items: ["Email flows (Klaviyo)", "SMS marketing campaigns", "Repeat purchase strategy", "Loyalty & referral programs"],
        icon: (
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182" />
            </svg>
        ),
    },
];

export default function GrowthEngine() {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
    const [activePillar, setActivePillar] = useState(0);

    // Cycle through pillars every 2.5s once in view
    useEffect(() => {
        if (!isInView) return;
        const timer = setInterval(() => {
            setActivePillar((prev) => (prev + 1) % 3);
        }, 2500);
        return () => clearInterval(timer);
    }, [isInView]);

    return (
        <section id="growth-engine" ref={sectionRef} className="section" style={{ background: "var(--bg-white)" }}>
            <div className="container">
                {/* Header */}
                <div className="text-center mb-16">
                    <motion.span className="inline-block text-xs font-bold uppercase tracking-widest mb-4 px-4 py-1.5 rounded-full"
                        style={{ color: "var(--green-700)", background: "var(--green-50)", border: "1px solid var(--green-200)" }}
                        initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                        Our System
                    </motion.span>
                    <motion.h2 className="text-4xl md:text-5xl font-bold mb-4"
                        initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                        transition={{ delay: 0.1 }}>
                        How We Scale{" "}
                        <span className="text-gradient-green">Shopify Stores</span>
                    </motion.h2>
                    <motion.p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--text-body)" }}
                        initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                        transition={{ delay: 0.2 }}>
                        Three pillars. One system. Built to scale your revenue profitably — not just increase your ad spend.
                    </motion.p>
                </div>

                {/* ── Flow Animation Bar (Desktop) ───────────────── */}
                <motion.div
                    className="hidden lg:flex items-center justify-center gap-0 mb-14 max-w-3xl mx-auto"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}>
                    {pillars.map((p, i) => (
                        <div key={p.number} className="flex items-center">
                            {/* Flow node */}
                            <motion.div
                                className="flex items-center gap-3 px-6 py-3 rounded-full cursor-pointer transition-all duration-500"
                                style={{
                                    background: activePillar === i ? p.glow : "transparent",
                                    border: `2px solid ${activePillar === i ? p.color : "var(--border-subtle)"}`,
                                    boxShadow: activePillar === i ? `0 0 20px ${p.glow}` : "none",
                                }}
                                onClick={() => setActivePillar(i)}
                                animate={{
                                    scale: activePillar === i ? 1.05 : 1,
                                }}>
                                <motion.div
                                    className="w-3 h-3 rounded-full"
                                    style={{ background: p.color }}
                                    animate={{
                                        scale: activePillar === i ? [1, 1.4, 1] : 1,
                                        opacity: activePillar === i ? 1 : 0.4,
                                    }}
                                    transition={{ duration: 1.2, repeat: activePillar === i ? Infinity : 0, ease: "easeInOut" }}
                                />
                                <span className="text-sm font-bold transition-colors duration-300"
                                    style={{ color: activePillar === i ? p.color : "var(--text-muted)" }}>
                                    {p.flowLabel}
                                </span>
                            </motion.div>

                            {/* Arrow connector */}
                            {i < 2 && (
                                <div className="flex items-center mx-2">
                                    <motion.div
                                        className="h-[2px] w-16 relative overflow-hidden"
                                        style={{ background: "var(--border-subtle)" }}>
                                        <motion.div
                                            className="absolute inset-y-0 left-0 h-full"
                                            style={{ background: `linear-gradient(90deg, ${pillars[i].color}, ${pillars[i + 1].color})` }}
                                            animate={{
                                                width: activePillar >= i ? "100%" : "0%",
                                            }}
                                            transition={{ duration: 0.8, ease: "easeOut" }}
                                        />
                                    </motion.div>
                                    <svg className="w-4 h-4 -ml-1" fill="none" stroke={activePillar > i ? pillars[i + 1].color : "var(--text-muted)"} viewBox="0 0 24 24" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M8 4l8 8-8 8" />
                                    </svg>
                                </div>
                            )}
                        </div>
                    ))}
                </motion.div>

                {/* ── Pillar Cards ───────────────────────────────── */}
                <div className="grid lg:grid-cols-3 gap-7">
                    {pillars.map((pillar, i) => (
                        <motion.div key={pillar.number}
                            className="relative p-7 rounded-2xl cursor-pointer transition-all duration-500"
                            style={{
                                background: "#FFFFFF",
                                border: `2px solid ${activePillar === i ? pillar.color : "var(--border-subtle)"}`,
                                boxShadow: activePillar === i
                                    ? `0 8px 32px ${pillar.glow}, 0 0 0 1px ${pillar.border}`
                                    : "var(--shadow-card)",
                                transform: activePillar === i ? "translateY(-4px)" : "translateY(0)",
                            }}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.15 }}
                            onClick={() => setActivePillar(i)}
                            onMouseEnter={() => setActivePillar(i)}>

                            {/* Active indicator glow */}
                            {activePillar === i && (
                                <motion.div
                                    className="absolute -inset-[1px] rounded-2xl pointer-events-none"
                                    style={{ background: `linear-gradient(135deg, ${pillar.color}15, transparent)` }}
                                    layoutId="pillarGlow"
                                    transition={{ duration: 0.4 }}
                                />
                            )}

                            <div className="relative z-10 flex flex-col h-full">
                                {/* Icon + Number */}
                                <div className="flex items-start justify-between mb-6">
                                    <motion.div
                                        className="w-14 h-14 rounded-xl flex items-center justify-center"
                                        style={{
                                            background: activePillar === i ? pillar.glow : "var(--bg-offwhite)",
                                            border: `1px solid ${activePillar === i ? pillar.border : "var(--border-subtle)"}`,
                                            color: pillar.color,
                                        }}
                                        animate={{
                                            scale: activePillar === i ? [1, 1.08, 1] : 1,
                                        }}
                                        transition={{ duration: 2, repeat: activePillar === i ? Infinity : 0, ease: "easeInOut" }}>
                                        {pillar.icon}
                                    </motion.div>
                                    <span className="text-4xl font-black opacity-10" style={{ color: pillar.color }}>{pillar.number}</span>
                                </div>

                                {/* Content */}
                                <h3 className="text-xl font-bold mb-1">{pillar.title}</h3>
                                <p className="text-sm font-semibold mb-4" style={{ color: pillar.color }}>{pillar.tagline}</p>

                                <ul className="space-y-2.5 flex-1">
                                    {pillar.items.map((item, j) => (
                                        <motion.li key={item}
                                            className="flex items-center gap-2 text-sm"
                                            style={{ color: "var(--text-body)" }}
                                            initial={{ opacity: 0, x: -8 }}
                                            animate={{ opacity: activePillar === i ? 1 : 0.7, x: 0 }}
                                            transition={{ delay: activePillar === i ? j * 0.08 : 0, duration: 0.3 }}>
                                            <svg className="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"
                                                style={{ color: pillar.color }}>
                                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                            </svg>
                                            {item}
                                        </motion.li>
                                    ))}
                                </ul>

                                {/* Micro result */}
                                <div className="mt-4 pt-4" style={{ borderTop: "1px solid #F3F4F6" }}>
                                    <p className="text-xs font-semibold mb-1" style={{ color: pillar.color }}>{pillar.microResult}</p>
                                    <span className="text-[11px] px-2.5 py-1 rounded-full font-medium" style={{ background: `${pillar.color}12`, border: `1px solid ${pillar.color}25`, color: pillar.color }}>
                                        ✓ {pillar.proof}
                                    </span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
