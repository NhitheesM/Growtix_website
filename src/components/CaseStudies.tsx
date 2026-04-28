"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef, useState, useEffect, useCallback } from "react";

/* ── Case data ────────────────────────────────────────────────────── */
const cases = [
    {
        id: 0,
        niche: "Beauty & Skincare",
        nicheColor: "#D946EF",
        nicheIcon: "💄",
        brand: "Glow & Co.",
        location: "Bangalore",
        duration: "90 days",
        before: "₹1.8L",
        after: "₹7.2L",
        growth: "+300%",
        chartBars: [22, 28, 25, 32, 38, 45, 60, 72, 80, 90, 95, 100],
        metrics: [
            { label: "ROAS", before: "1.2x", after: "4.1x" },
            { label: "Conv. Rate", before: "0.7%", after: "2.8%" },
            { label: "Repeat Purchase", before: "6%", after: "34%" },
        ],
        fixed: ["Meta ad restructure", "Product page CRO", "Abandoned cart flows"],
        quote: "We were spending ₹80K/month on ads and barely breaking even. Growtix showed us exactly where the money was leaking.",
        founder: "Co-founder, Glow & Co.",
        highlight: "4x revenue in 90 days",
    },
    {
        id: 1,
        niche: "Fashion & Apparel",
        nicheColor: "#7C3AED",
        nicheIcon: "👗",
        brand: "Zuri Studio",
        location: "Delhi",
        duration: "75 days",
        before: "₹4.1L",
        after: "₹14.3L",
        growth: "+248%",
        chartBars: [30, 30, 35, 40, 38, 48, 55, 65, 75, 88, 95, 100],
        metrics: [
            { label: "ROAS", before: "1.5x", after: "3.8x" },
            { label: "Conv. Rate", before: "0.9%", after: "3.1%" },
            { label: "Repeat Purchase", before: "8%", after: "34%" },
        ],
        fixed: ["WhatsApp retention flows", "Creative A/B testing", "Collection page redesign"],
        quote: "Our repeat purchase rate went from 8% to 34% in 75 days. That alone changed the entire unit economics of our brand.",
        founder: "Founder, Zuri Studio",
        highlight: "CAC dropped 63%",
    },
    {
        id: 2,
        niche: "Health & Supplements",
        nicheColor: "#059669",
        nicheIcon: "💊",
        brand: "VitaCore",
        location: "Mumbai",
        duration: "60 days",
        before: "₹2.3L",
        after: "₹8.6L",
        growth: "+274%",
        chartBars: [20, 22, 28, 30, 35, 42, 55, 68, 78, 90, 96, 100],
        metrics: [
            { label: "ROAS", before: "1.8x", after: "4.4x" },
            { label: "Conv. Rate", before: "1.1%", after: "3.2%" },
            { label: "Repeat Purchase", before: "12%", after: "41%" },
        ],
        fixed: ["Subscription funnel setup", "Post-purchase upsells", "Email nurture sequences"],
        quote: "We didn't realise how much money we were leaving in the cart. The upsell funnel alone added ₹1.2L in the first month.",
        founder: "CEO, VitaCore",
        highlight: "₹1.2L added from upsells alone",
    },
    {
        id: 3,
        niche: "Home & Living",
        nicheColor: "#D97706",
        nicheIcon: "🏠",
        brand: "NestMade",
        location: "Hyderabad",
        duration: "120 days",
        before: "₹80K",
        after: "₹3.2L",
        growth: "+300%",
        chartBars: [18, 20, 22, 25, 28, 35, 45, 58, 70, 82, 92, 100],
        metrics: [
            { label: "ROAS", before: "1.1x", after: "3.2x" },
            { label: "Conv. Rate", before: "0.5%", after: "2.1%" },
            { label: "Repeat Purchase", before: "4%", after: "28%" },
        ],
        fixed: ["Multi-channel ad strategy", "Product bundle creation", "AOV optimisation"],
        quote: "We were only on Instagram with one product. Growtix built us a full system — ads, email, bundles. We 4x'd in 4 months.",
        founder: "Founder, NestMade",
        highlight: "AOV grew 45%",
    },
];

const TOTAL = cases.length + 1;   // 4 case slides + 1 CTA slide
const CTA_INDEX = cases.length;   // index 4
const CASE_DELAY = 5500;
const CTA_DELAY = 10000;



/* ── Main export ──────────────────────────────────────────────────── */
export default function CaseStudies() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-80px" });
    const shouldReduceMotion = useReducedMotion();
    const [active, setActive] = useState(0);
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const overflowRef = useRef<HTMLDivElement>(null);
    const [slideWidth, setSlideWidth] = useState(0);

    // Measure overflow container so CTA width is exact pixels (% breaks in flex tracks)
    useEffect(() => {
        const el = overflowRef.current;
        if (!el) return;
        const update = () => setSlideWidth(el.offsetWidth);
        update();
        const ro = new ResizeObserver(update);
        ro.observe(el);
        return () => ro.disconnect();
    }, []);

    const go = useCallback((next: number) => {
        setActive((next + TOTAL) % TOTAL);
    }, []);

    // Reset to slide 1 when "See Our Results" is clicked from anywhere
    useEffect(() => {
        const reset = () => setActive(0);
        window.addEventListener("reset-carousel", reset);
        return () => window.removeEventListener("reset-carousel", reset);
    }, []);

    useEffect(() => {
        if (timerRef.current) clearTimeout(timerRef.current);
        const delay = active === CTA_INDEX ? CTA_DELAY : CASE_DELAY;
        timerRef.current = setTimeout(() => go(active + 1), delay);
        return () => { if (timerRef.current) clearTimeout(timerRef.current); };
    }, [active, go]);

    return (
        <section ref={ref} id="results" className="section relative overflow-hidden"
            style={{ background: "#F9FAFB" }}>

            <div className="container relative z-10">

                {/* Header */}
                <div className="text-center mb-12">
                    <motion.span
                        className="inline-block text-xs font-bold uppercase tracking-widest mb-4 px-4 py-1.5 rounded-full"
                        style={{ color: "var(--green-700)", background: "var(--green-50)", border: "1px solid var(--green-200)" }}
                        initial={{ opacity: 0, y: 12 }} animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.4 }}>
                        Client Results
                    </motion.span>
                    <motion.h2 className="text-4xl md:text-5xl font-bold mb-3" style={{ color: "#111827" }}
                        initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.1 }}>
                        Shopify Brands We&apos;ve{" "}
                        <span className="text-gradient-green">Scaled</span>
                    </motion.h2>
                    <motion.p className="text-base" style={{ color: "#6B7280" }}
                        initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
                        transition={{ delay: 0.2 }}>
                        Real numbers. Real brands. Brand names changed for confidentiality.
                    </motion.p>
                </div>

                {/* Carousel */}
                <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={shouldReduceMotion ? { duration: 0 } : { delay: 0.3 }}>

                    {/* Sliding track */}
                    <div className="overflow-hidden relative" ref={overflowRef}>
                        <motion.div
                            className="flex gap-5"
                            animate={{ x: `calc(-${active} * (76% + 1.25rem))` }}
                            transition={shouldReduceMotion ? { duration: 0 } : { type: "spring", stiffness: 280, damping: 32 }}>

                            {/* Case slides 0–3 */}
                            {cases.map((cs, i) => {
                                const isActive = i === active;
                                return (
                                    <div
                                        key={cs.id}
                                        onClick={() => !isActive && go(i)}
                                        className="flex-shrink-0 rounded-2xl overflow-hidden select-none"
                                        style={{
                                            width: "76%",
                                            background: "#FFFFFF",
                                            border: `1px solid ${isActive ? cs.nicheColor + "40" : "#E5E7EB"}`,
                                            boxShadow: isActive
                                                ? `0 8px 32px ${cs.nicheColor}18, 0 2px 8px rgba(0,0,0,0.06)`
                                                : "0 2px 8px rgba(0,0,0,0.04)",
                                            opacity: isActive ? 1 : 0.5,
                                            transition: "opacity 0.4s, box-shadow 0.4s, border-color 0.4s",
                                            cursor: isActive ? "default" : "pointer",
                                        }}>

                                        {/* Progress bar */}
                                        <div className="h-[3px] w-full" style={{ background: "#F3F4F6" }}>
                                            {isActive && (
                                                <motion.div
                                                    key={`bar-${active}`}
                                                    className="h-full"
                                                    style={{ background: cs.nicheColor, borderRadius: 2 }}
                                                    initial={{ width: "0%" }}
                                                    animate={{ width: "100%" }}
                                                    transition={{ duration: shouldReduceMotion ? 0 : CASE_DELAY / 1000, ease: "linear" }}
                                                />
                                            )}
                                        </div>

                                        <div className="grid md:grid-cols-2">

                                            {/* LEFT */}
                                            <div className="p-7 md:p-9 flex flex-col gap-5"
                                                style={{ borderRight: "1px solid #F3F4F6" }}>

                                                {/* Case Study label */}
                                                <div className="flex items-center gap-2 flex-wrap">
                                                    <span className="text-[9px] uppercase tracking-widest font-bold" style={{ color: "#9CA3AF" }}>Case Study</span>
                                                    <span className="flex items-center gap-1 text-[9px] font-bold px-2 py-0.5 rounded-full" style={{ background: "#ECFDF5", color: "#059669", border: "1px solid #A7F3D0" }}>
                                                        <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>
                                                        Verified Shopify Data
                                                    </span>
                                                </div>

                                                <div className="flex items-center gap-3 flex-wrap">
                                                    <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full"
                                                        style={{ color: cs.nicheColor, background: `${cs.nicheColor}12`, border: `1px solid ${cs.nicheColor}25` }}>
                                                        {cs.nicheIcon} {cs.niche}
                                                    </span>
                                                    <span className="text-xs" style={{ color: "#9CA3AF" }}>
                                                        {cs.location} · {cs.duration}
                                                    </span>
                                                </div>

                                                <div>
                                                    <h3 className="text-xl font-bold mb-2" style={{ color: "#111827" }}>{cs.brand}</h3>
                                                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full"
                                                        style={{ color: "#059669", background: "#ECFDF5", border: "1px solid #A7F3D0" }}>
                                                        {cs.highlight}
                                                    </span>
                                                </div>

                                                <blockquote className="flex-1">
                                                    <p className="text-2xl font-serif leading-none mb-2" style={{ color: cs.nicheColor }}>&ldquo;</p>
                                                    <p className="text-sm leading-relaxed" style={{ color: "#374151" }}>{cs.quote}</p>
                                                    <footer className="mt-3 text-xs font-medium" style={{ color: "#9CA3AF" }}>
                                                        — {cs.founder}
                                                    </footer>
                                                </blockquote>

                                                <div>
                                                    <p className="text-[9px] uppercase tracking-widest font-bold mb-2" style={{ color: "#9CA3AF" }}>What We Fixed</p>
                                                    <div className="flex flex-wrap gap-1.5">
                                                        {cs.fixed.map(f => (
                                                            <span key={f} className="text-[11px] px-2 py-0.5 rounded-full flex items-center gap-1"
                                                                style={{ background: "#F9FAFB", border: "1px solid #E5E7EB", color: "#374151" }}>
                                                                <span style={{ color: "#5EBB47" }}>✓</span> {f}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>

                                            {/* RIGHT */}
                                            <div className="p-7 md:p-9 flex flex-col gap-4 justify-center"
                                                style={{ background: "#FAFAFA" }}>

                                                {/* Blurred revenue chart — proof element */}
                                                <div className="rounded-xl overflow-hidden relative" style={{ background: "#FFFFFF", border: "1px solid #E5E7EB" }}>
                                                    <div className="px-3 pt-2.5 flex items-center justify-between">
                                                        <span className="text-[9px] font-semibold" style={{ color: "#9CA3AF" }}>Shopify Revenue · Monthly</span>
                                                        <span className="text-[9px] px-1.5 py-0.5 rounded" style={{ background: "#F0FDF4", color: "#16A34A" }}>↑ {cs.growth}</span>
                                                    </div>
                                                    <div className="flex items-end gap-[3px] px-3 pb-2 pt-1 h-12">
                                                        {cs.chartBars.map((h: number, idx: number) => (
                                                            <div key={idx} className="flex-1 rounded-t-sm" style={{ height: `${h}%`, background: idx >= 7 ? cs.nicheColor : `${cs.nicheColor}35` }} />
                                                        ))}
                                                    </div>
                                                    <div className="absolute inset-0 flex items-center justify-center" style={{ backdropFilter: "blur(3px)", WebkitBackdropFilter: "blur(3px)", background: "rgba(255,255,255,0.4)" }}>
                                                        <span className="text-[9px] font-bold px-2 py-0.5 rounded-full" style={{ background: "rgba(255,255,255,0.95)", border: "1px solid #E5E7EB", color: "#6B7280" }}>🔒 Blurred for Privacy</span>
                                                    </div>
                                                </div>

                                                <div className="text-center py-5 rounded-xl"
                                                    style={{ background: "#FFFFFF", border: "1px solid #E5E7EB" }}>
                                                    <p className="text-[9px] uppercase tracking-widest mb-3" style={{ color: "#9CA3AF" }}>Monthly Revenue</p>
                                                    <div className="flex items-center justify-center gap-3">
                                                        <div className="text-center">
                                                            <p className="text-2xl font-bold font-mono" style={{ color: "#EF4444" }}>{cs.before}</p>
                                                            <p className="text-[9px] mt-0.5" style={{ color: "#9CA3AF" }}>before</p>
                                                        </div>
                                                        <div className="flex flex-col items-center gap-1">
                                                            <div className="w-7 h-7 rounded-full flex items-center justify-center"
                                                                style={{ background: `${cs.nicheColor}15` }}>
                                                                <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                                                                    <path d="M2 7h10M8 3l4 4-4 4" stroke={cs.nicheColor} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                                                                </svg>
                                                            </div>
                                                            <span className="text-[10px] font-bold" style={{ color: "#059669" }}>{cs.growth}</span>
                                                        </div>
                                                        <div className="text-center">
                                                            <p className="text-2xl font-bold font-mono" style={{ color: "#059669" }}>{cs.after}</p>
                                                            <p className="text-[9px] mt-0.5" style={{ color: "#9CA3AF" }}>after</p>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="flex flex-col gap-2">
                                                    {cs.metrics.map(m => (
                                                        <div key={m.label}
                                                            className="flex items-center justify-between px-3 py-2.5 rounded-lg"
                                                            style={{ background: "#FFFFFF", border: "1px solid #E5E7EB" }}>
                                                            <span className="text-xs" style={{ color: "#6B7280" }}>{m.label}</span>
                                                            <div className="flex items-center gap-2">
                                                                <span className="text-xs font-mono" style={{ color: "#EF4444" }}>{m.before}</span>
                                                                <svg width="14" height="7" viewBox="0 0 14 7" fill="none">
                                                                    <path d="M1 3.5h12M9 1l3 2.5L9 6" stroke="#D1D5DB" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
                                                                </svg>
                                                                <span className="text-xs font-mono font-bold" style={{ color: "#059669" }}>{m.after}</span>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}

                            {/* Slide 5 — CTA: always full-width; overflow clips the peek */}
                            {(() => {
                                const isCTAActive = active === CTA_INDEX;
                                return (
                                    <div
                                        onClick={() => !isCTAActive && go(CTA_INDEX)}
                                        className="flex-shrink-0 rounded-2xl overflow-hidden select-none relative flex min-h-[520px] md:min-h-[340px]"
                                        style={{
                                            width: slideWidth > 0 ? `${slideWidth}px` : "76%",
                                            background: "#111827",
                                            border: `1px solid ${isCTAActive ? "rgba(94,187,71,0.3)" : "#1F2937"}`,
                                            boxShadow: isCTAActive ? "0 8px 40px rgba(94,187,71,0.10)" : "0 2px 8px rgba(0,0,0,0.15)",
                                            opacity: isCTAActive ? 1 : 0.5,
                                            transition: "opacity 0.4s, box-shadow 0.4s, border-color 0.4s",
                                            cursor: isCTAActive ? "default" : "pointer",
                                        }}>

                                        {/* Progress bar */}
                                        <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: "rgba(255,255,255,0.05)" }}>
                                            {isCTAActive && (
                                                <motion.div
                                                    key="cta-bar"
                                                    className="h-full"
                                                    style={{ background: "#5EBB47", borderRadius: 2 }}
                                                    initial={{ width: "0%" }}
                                                    animate={{ width: "100%" }}
                                                    transition={{ duration: shouldReduceMotion ? 0 : CTA_DELAY / 1000, ease: "linear" }}
                                                />
                                            )}
                                        </div>

                                        {/* Two-column layout: stats left (25%), copy+CTA right (75%) */}
                                        <div className="grid w-full grid-cols-1 md:grid-cols-[1fr_3fr]">

                                            {/* LEFT — stats (25%) */}
                                            <div
                                                className="flex flex-col items-center justify-center gap-5 p-6 md:p-10 border-b md:border-b-0 md:border-r"
                                                style={{ borderColor: "rgba(255,255,255,0.06)" }}>
                                                <p className="text-[10px] uppercase tracking-widest font-bold" style={{ color: "rgba(255,255,255,0.3)" }}>Across all clients</p>
                                                {[
                                                    { value: "40+", label: "Shopify Brands Scaled" },
                                                    { value: "₹5Cr+", label: "Revenue Generated" },
                                                    { value: "3.2x", label: "Avg ROAS Delivered" },
                                                ].map(s => (
                                                    <div key={s.label} className="text-center">
                                                        <p className="text-4xl font-bold font-mono" style={{ color: "#5EBB47" }}>{s.value}</p>
                                                        <p className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.35)" }}>{s.label}</p>
                                                    </div>
                                                ))}
                                            </div>

                                            {/* RIGHT — copy + CTA */}
                                            <div className="flex flex-col items-center justify-center text-center px-6 py-8 md:px-10 md:py-10 gap-5">
                                                <p className="text-3xl md:text-5xl font-bold leading-tight" style={{ color: "rgba(255,255,255,0.92)" }}>
                                                    Your store could be<br />the next case study.
                                                </p>
                                                <p className="text-base leading-relaxed max-w-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
                                                    We&apos;ll audit your funnel for free and show you exactly where you&apos;re leaving money on the table.
                                                </p>
                                                <a href="/free-audit"
                                                    className="btn btn-primary px-8 py-3.5 inline-flex w-full md:w-auto justify-center"
                                                    onClick={e => e.stopPropagation()}>
                                                    <span>Get Results Like These</span>
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                                    </svg>
                                                </a>
                                                <p className="text-[11px]" style={{ color: "rgba(255,255,255,0.18)" }}>Free · No commitment · 24-hr response</p>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })()}

                        </motion.div>
                    </div>

                    {/* Navigation */}
                    <div className="flex items-center justify-between mt-5">

                        {/* Dots — 5 total */}
                        <div className="flex items-center gap-2">
                            {Array.from({ length: TOTAL }).map((_, i) => {
                                const color = i < cases.length ? cases[i].nicheColor : "#5EBB47";
                                return (
                                    <button key={i} onClick={() => go(i)}
                                        className="rounded-full transition-all duration-300"
                                        style={{
                                            width: active === i ? "22px" : "7px",
                                            height: "7px",
                                            background: active === i ? color : "#D1D5DB",
                                        }} />
                                );
                            })}
                            <span className="ml-2 text-xs" style={{ color: "#9CA3AF" }}>
                                {active + 1} / {TOTAL}
                            </span>
                        </div>

                        {/* Prev / Next */}
                        <div className="flex items-center gap-2">
                            <button onClick={() => go(active - 1)}
                                className="w-10 h-10 rounded-full flex items-center justify-center"
                                style={{ background: "#F3F4F6", border: "1px solid #E5E7EB" }}>
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                    <path d="M10 3L5 8l5 5" stroke="#374151" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </button>
                            <button onClick={() => go(active + 1)}
                                className="w-10 h-10 rounded-full flex items-center justify-center"
                                style={{ background: "#111827" }}>
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                    <path d="M6 3l5 5-5 5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </button>
                        </div>
                    </div>

                    <p className="mt-3 text-center text-[11px]" style={{ color: "#9CA3AF" }}>
                        Brand names changed to protect client confidentiality · Metrics drawn from Shopify analytics
                    </p>
                </motion.div>

            </div>
        </section>
    );
}
