"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

function AnimatedNumber({ value, suffix = "", prefix = "", duration = 1.5, inView }: {
    value: number; suffix?: string; prefix?: string; duration?: number; inView: boolean;
}) {
    const [display, setDisplay] = useState(0);
    useEffect(() => {
        if (!inView) return;
        let start = 0;
        const end = value;
        const step = end / (duration * 60);
        const timer = setInterval(() => {
            start += step;
            if (start >= end) { setDisplay(end); clearInterval(timer); }
            else setDisplay(Math.floor(start * 10) / 10);
        }, 1000 / 60);
        return () => clearInterval(timer);
    }, [inView, value, duration]);

    const formatted = Number.isInteger(value) ? Math.floor(display).toString() : display.toFixed(1);
    return <span>{prefix}{formatted}{suffix}</span>;
}

const featuredCase = {
    brand: "D2C Fashion Brand",
    niche: "Fashion & Apparel · Mumbai",
    problem: "Stuck at ₹2L/month with 1.2x ROAS — ads barely breaking even. No retention system, customers buying once and never returning.",
    strategy: "Full-funnel rebuild: new ad creatives, landing page CRO, Klaviyo email flows, SMS retention, AOV optimization.",
    revBefore: "₹2L",
    revAfter: "₹8L",
    timeline: "60 Days",
    metrics: [
        { label: "Monthly Revenue", before: "₹2L", after: "₹8L", numValue: 8, suffix: "L", prefix: "₹", color: "#5EBB47" },
        { label: "ROAS", before: "1.2x", after: "3.8x", numValue: 3.8, suffix: "x", prefix: "", color: "#4ADE80" },
        { label: "Repeat Rate", before: "4%", after: "34%", numValue: 34, suffix: "%", prefix: "", color: "#22C55E" },
        { label: "AOV Lift", before: "—", after: "+42%", numValue: 42, suffix: "%", prefix: "+", color: "#5EBB47" },
    ],
    whatWeDid: ["Funnel optimization & CRO", "Creative testing (Meta + Google)", "Klaviyo retention flows", "AOV upsells & bundles"],
};

const smallCases = [
    {
        brand: "Health & Wellness Store",
        niche: "Supplements · Delhi",
        revBefore: "₹1.5L",
        revAfter: "₹5.8L",
        timeline: "45 Days",
        highlight: "2.4% Conv. Rate (was 0.8%)",
        strategy: "Product page redesign, checkout optimization, urgency triggers and social proof injection.",
        metrics: [
            { label: "Conversion", before: "0.8%", after: "2.4%", numValue: 2.4, suffix: "%", prefix: "", color: "#5EBB47" },
            { label: "Revenue", before: "₹1.5L", after: "₹5.8L", numValue: 5.8, suffix: "L", prefix: "₹", color: "#4ADE80" },
        ],
    },
    {
        brand: "Premium Skincare Brand",
        niche: "Skincare · Bangalore",
        revBefore: "₹3L",
        revAfter: "₹9L",
        timeline: "90 Days",
        highlight: "+₹3.5L/mo from retention alone",
        strategy: "Klaviyo email flows, SMS campaigns, loyalty program, and post-purchase upsell sequences.",
        metrics: [
            { label: "Repeat Rate", before: "5%", after: "42%", numValue: 42, suffix: "%", prefix: "", color: "#5EBB47" },
            { label: "Revenue", before: "₹3L", after: "₹9L", numValue: 9, suffix: "L", prefix: "₹", color: "#4ADE80" },
        ],
    },
];

export default function Results() {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

    return (
        <section id="results" ref={sectionRef} className="section" style={{ background: "var(--bg-offwhite)" }}>
            <div className="container">
                {/* Header */}
                <div className="text-center mb-16">
                    <motion.span className="inline-block text-xs font-bold uppercase tracking-widest mb-4 px-4 py-1.5 rounded-full"
                        style={{ color: "var(--green-700)", background: "var(--green-50)", border: "1px solid var(--green-200)" }}
                        initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                        Proven Results
                    </motion.span>
                    <motion.h2 className="text-4xl md:text-5xl font-bold mb-4"
                        initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }} transition={{ delay: 0.1 }}>
                        Real Shopify Brands.{" "}
                        <span className="text-gradient-green">Real Revenue Growth.</span>
                    </motion.h2>
                    <motion.p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--text-body)" }}
                        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                        transition={{ delay: 0.2 }}>
                        Data-driven results from Shopify brands that trusted us to operate their growth.
                    </motion.p>
                </div>

                {/* Featured big card */}
                <motion.div
                    className="card mb-7 overflow-hidden"
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.2, duration: 0.7, ease: "easeOut" }}>
                    <div className="grid lg:grid-cols-[1fr_auto] gap-0">
                        {/* Left content */}
                        <div className="p-8 md:p-10">
                            {/* Brand header */}
                            <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                                <div>
                                    <p className="text-[11px] font-bold uppercase tracking-widest mb-1" style={{ color: "var(--text-muted)" }}>
                                        {featuredCase.niche}
                                    </p>
                                    <h3 className="text-2xl font-bold">{featuredCase.brand}</h3>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-xs font-bold px-3 py-1.5 rounded-full"
                                        style={{ color: "var(--green-700)", background: "var(--green-50)", border: "1px solid var(--green-200)" }}>
                                        ✦ Featured Case Study
                                    </span>
                                    <span className="text-xs font-bold px-3 py-1.5 rounded-full"
                                        style={{ color: "#5EBB47", background: "rgba(94,187,71,0.08)", border: "1px solid rgba(94,187,71,0.2)" }}>
                                        {featuredCase.timeline}
                                    </span>
                                </div>
                            </div>

                            {/* Revenue transformation — BIG */}
                            <div className="flex items-center gap-4 mb-6 p-5 rounded-2xl"
                                style={{ background: "linear-gradient(135deg, rgba(239,68,68,0.05), rgba(94,187,71,0.07))", border: "1px solid rgba(255,255,255,0.06)" }}>
                                <div className="text-center">
                                    <p className="text-[10px] uppercase tracking-widest mb-1" style={{ color: "rgba(239,68,68,0.6)" }}>Before</p>
                                    <p className="text-4xl md:text-5xl font-black" style={{ color: "#F87171" }}>{featuredCase.revBefore}</p>
                                    <p className="text-[10px] mt-1" style={{ color: "var(--text-muted)" }}>monthly revenue</p>
                                </div>
                                <div className="flex-1 flex flex-col items-center gap-1 px-4">
                                    <svg className="w-8 h-8" fill="none" viewBox="0 0 32 32">
                                        <path d="M4 16h24M20 8l8 8-8 8" stroke="#5EBB47" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                    <span className="text-xl md:text-2xl font-black" style={{ color: "#4ADE80" }}>+300%</span>
                                </div>
                                <div className="text-center">
                                    <p className="text-[10px] uppercase tracking-widest mb-1" style={{ color: "rgba(74,222,128,0.6)" }}>After</p>
                                    <p className="text-4xl md:text-5xl font-black" style={{ color: "#4ADE80" }}>{featuredCase.revAfter}</p>
                                    <p className="text-[10px] mt-1" style={{ color: "var(--text-muted)" }}>monthly revenue</p>
                                </div>
                            </div>

                            {/* Metrics grid */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                                {featuredCase.metrics.map((m) => (
                                    <div key={m.label} className="text-center px-3 py-4 rounded-xl"
                                        style={{ background: "var(--bg-offwhite)", border: "1px solid var(--border-subtle)" }}>
                                        <p className="text-xl font-bold" style={{ color: m.color }}>
                                            <AnimatedNumber value={m.numValue} prefix={m.prefix} suffix={m.suffix} inView={isInView} duration={1.8} />
                                        </p>
                                        <p className="text-[10px] mt-1" style={{ color: "var(--text-muted)" }}>{m.label}</p>
                                        <p className="text-[9px] mt-0.5" style={{ color: "rgba(0,0,0,0.3)" }}>{m.before} → {m.after}</p>
                                    </div>
                                ))}
                            </div>

                            {/* What we did */}
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-widest mb-3" style={{ color: "var(--text-muted)" }}>
                                    What We Did
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {featuredCase.whatWeDid.map((w) => (
                                        <span key={w} className="text-xs font-semibold px-3 py-1.5 rounded-full"
                                            style={{ background: "var(--green-50)", color: "var(--green-700)", border: "1px solid var(--green-200)" }}>
                                            ✓ {w}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Two smaller cards */}
                <div className="grid md:grid-cols-2 gap-7">
                    {smallCases.map((cs, i) => (
                        <motion.div key={i}
                            className="card p-7 flex flex-col"
                            initial={{ opacity: 0, y: 40 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.4 + i * 0.18, duration: 0.6, ease: "easeOut" }}>

                            <div className="flex items-start justify-between mb-4">
                                <div>
                                    <p className="text-[11px] font-bold uppercase tracking-widest mb-1" style={{ color: "var(--text-muted)" }}>
                                        {cs.niche}
                                    </p>
                                    <h3 className="text-lg font-bold">{cs.brand}</h3>
                                </div>
                                <span className="text-[11px] font-bold px-3 py-1 rounded-full flex-shrink-0"
                                    style={{ color: "#5EBB47", background: "rgba(94,187,71,0.08)", border: "1px solid rgba(94,187,71,0.2)" }}>
                                    {cs.timeline}
                                </span>
                            </div>

                            {/* Revenue pill */}
                            <div className="flex items-center gap-3 mb-5 px-4 py-3 rounded-xl"
                                style={{ background: "var(--bg-offwhite)", border: "1px solid var(--border-subtle)" }}>
                                <span className="text-xl font-black" style={{ color: "#F87171" }}>{cs.revBefore}</span>
                                <span className="text-base" style={{ color: "var(--text-muted)" }}>→</span>
                                <span className="text-xl font-black" style={{ color: "#4ADE80" }}>{cs.revAfter}</span>
                                <span className="ml-auto text-xs font-semibold px-2 py-1 rounded-full"
                                    style={{ background: "rgba(94,187,71,0.08)", color: "#5EBB47", border: "1px solid rgba(94,187,71,0.2)" }}>
                                    {cs.highlight}
                                </span>
                            </div>

                            <p className="text-sm leading-relaxed flex-1 mb-5" style={{ color: "var(--text-body)" }}>{cs.strategy}</p>

                            <div className="grid grid-cols-2 gap-3 mt-auto">
                                {cs.metrics.map((m) => (
                                    <div key={m.label} className="text-center px-3 py-3 rounded-xl"
                                        style={{ background: "var(--bg-offwhite)", border: "1px solid var(--border-subtle)" }}>
                                        <p className="text-lg font-bold" style={{ color: m.color }}>
                                            <AnimatedNumber value={m.numValue} prefix={m.prefix} suffix={m.suffix} inView={isInView} duration={1.8} />
                                        </p>
                                        <p className="text-[10px] font-medium mt-1" style={{ color: "var(--text-muted)" }}>{m.label}</p>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* CTA */}
                <motion.div className="mt-14 text-center"
                    initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }} transition={{ delay: 0.8 }}>
                    <p className="mb-5 text-base" style={{ color: "var(--text-body)" }}>
                        Want results like these for <em>your</em> Shopify store?
                    </p>
                    <a href="/free-audit" className="btn btn-primary px-8 py-3.5">
                        <span>Book a Free Growth Audit</span>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
