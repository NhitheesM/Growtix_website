"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

function useAnimatedCounter(end: number, duration: number, inView: boolean, decimals = 0) {
    const [val, setVal] = useState(0);
    useEffect(() => {
        if (!inView) return;
        let start = 0;
        const step = end / (duration * 60);
        const timer = setInterval(() => {
            start += step;
            if (start >= end) { setVal(end); clearInterval(timer); }
            else setVal(Number(start.toFixed(decimals)));
        }, 1000 / 60);
        return () => clearInterval(timer);
    }, [inView, end, duration, decimals]);
    return val;
}

// SVG Revenue Growth Line
function RevenueGraph({ inView }: { inView: boolean }) {
    const pathRef = useRef<SVGPathElement>(null);
    useEffect(() => {
        if (!inView || !pathRef.current) return;
        const length = pathRef.current.getTotalLength();
        pathRef.current.style.strokeDasharray = `${length}`;
        pathRef.current.style.strokeDashoffset = `${length}`;
        pathRef.current.style.transition = "stroke-dashoffset 2.5s ease-out 0.5s";
        requestAnimationFrame(() => {
            if (pathRef.current) pathRef.current.style.strokeDashoffset = "0";
        });
    }, [inView]);

    return (
        <svg viewBox="0 0 400 120" className="w-full h-full" preserveAspectRatio="none">
            {/* Grid lines */}
            {[20, 40, 60, 80, 100].map(y => (
                <line key={y} x1="0" y1={y} x2="400" y2={y} stroke="var(--border-subtle)" strokeWidth="0.5" />
            ))}
            {/* Glow area under curve */}
            <defs>
                <linearGradient id="graphFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="rgba(94,187,71,0.2)" />
                    <stop offset="100%" stopColor="rgba(94,187,71,0)" />
                </linearGradient>
                <linearGradient id="graphStroke" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#5EBB47" />
                    <stop offset="100%" stopColor="#22C55E" />
                </linearGradient>
            </defs>
            {/* Area fill */}
            <motion.path
                d="M0,100 C50,95 80,85 120,75 C160,65 180,60 220,45 C260,30 300,22 340,18 C360,15 380,12 400,8 L400,120 L0,120 Z"
                fill="url(#graphFill)"
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 1, delay: 1 }}
            />
            {/* Line */}
            <path
                ref={pathRef}
                d="M0,100 C50,95 80,85 120,75 C160,65 180,60 220,45 C260,30 300,22 340,18 C360,15 380,12 400,8"
                fill="none"
                stroke="url(#graphStroke)"
                strokeWidth="2.5"
                strokeLinecap="round"
            />
            {/* End dot */}
            <motion.circle
                cx="400" cy="8" r="4"
                fill="#5EBB47"
                initial={{ scale: 0, opacity: 0 }}
                animate={inView ? { scale: 1, opacity: 1 } : {}}
                transition={{ delay: 3, duration: 0.4 }}
            />
        </svg>
    );
}

export default function DashboardMetrics() {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

    const revenue = useAnimatedCounter(847, 2, isInView);
    const roas = useAnimatedCounter(3.8, 2, isInView, 1);
    const orders = useAnimatedCounter(1243, 2.2, isInView);
    const convRate = useAnimatedCounter(2.4, 1.8, isInView, 1);

    return (
        <section ref={sectionRef} className="section relative overflow-hidden" style={{ background: "var(--bg-offwhite)" }}>
            <div className="container">
                {/* Header */}
                <div className="text-center mb-12">
                    <motion.span className="inline-block text-xs font-bold uppercase tracking-widest mb-4 px-4 py-1.5 rounded-full"
                        style={{ color: "var(--green-700)", background: "var(--green-50)", border: "1px solid var(--green-200)" }}
                        initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                        Data-Driven Growth
                    </motion.span>
                    <motion.h2 className="text-4xl md:text-5xl font-bold mb-4"
                        initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }} transition={{ delay: 0.1 }}>
                        We Make Decisions Based on Data —
                        <br />
                        <span className="text-gradient-green">Not Guesswork</span>
                    </motion.h2>
                    <motion.p className="text-lg max-w-xl mx-auto" style={{ color: "var(--text-body)" }}
                        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
                        Every decision we make is backed by real numbers — ROAS, conversion rates, and repeat purchase data updated daily.
                    </motion.p>
                </div>

                {/* Dashboard mockup */}
                <motion.div
                    className="max-w-4xl mx-auto rounded-2xl overflow-hidden"
                    style={{
                        background: "#FFFFFF",
                        border: "1px solid var(--border-subtle)",
                        boxShadow: "0 20px 60px rgba(0,0,0,0.06)",
                    }}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}>

                    {/* Top bar */}
                    <div className="flex items-center gap-2 px-5 py-3" style={{ borderBottom: "1px solid var(--border-subtle)" }}>
                        <div className="flex gap-1.5">
                            <div className="w-3 h-3 rounded-full" style={{ background: "#EF4444" }} />
                            <div className="w-3 h-3 rounded-full" style={{ background: "#F59E0B" }} />
                            <div className="w-3 h-3 rounded-full" style={{ background: "#22C55E" }} />
                        </div>
                        <span className="text-xs ml-3 font-mono" style={{ color: "var(--text-muted)" }}>Growth Dashboard — Last 30 Days</span>
                    </div>

                    {/* Metrics row */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-0" style={{ borderBottom: "1px solid var(--border-subtle)" }}>
                        {[
                            { label: "ROAS Improvement", value: `${roas}x`, sub: "Avg across all brands", color: "#5EBB47" },
                            { label: "Conv. Rate", value: `${convRate}%`, sub: "Store-wide avg", color: "#5EBB47" },
                            { label: "Repeat Purchase %", value: `${orders > 1000 ? "38" : Math.floor(orders / 30)}%`, sub: "+34pt lift", color: "#22C55E" },
                            { label: "Revenue Generated", value: `₹${revenue}K`, sub: "+38% vs last month", color: "#1F2937" },
                        ].map((m, j) => (
                            <div key={m.label} className="px-5 py-5"
                                style={{ borderRight: j < 3 ? "1px solid var(--border-subtle)" : "none" }}>
                                <p className="text-[11px] font-medium uppercase tracking-wider mb-1" style={{ color: "var(--text-muted)" }}>{m.label}</p>
                                <motion.p className="text-2xl md:text-3xl font-bold" style={{ color: m.color }}
                                    initial={{ scale: 0.8 }}
                                    animate={isInView ? { scale: 1 } : {}}
                                    transition={{ delay: 0.5 + j * 0.15, duration: 0.4, type: "spring" }}>
                                    {m.value}
                                </motion.p>
                                <p className="text-[11px] mt-1" style={{ color: "var(--text-muted)" }}>
                                    <span style={{ color: "#5EBB47" }}>↑</span> {m.sub}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Revenue graph */}
                    <div className="px-5 pt-5 pb-6">
                        <p className="text-xs font-medium mb-3" style={{ color: "var(--text-muted)" }}>Revenue Trend</p>
                        <div className="h-32 md:h-40">
                            <RevenueGraph inView={isInView} />
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
