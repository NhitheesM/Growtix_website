"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const trustPoints = [
    "No long-term contracts",
    "Revenue-focused partnerships",
    "Full-funnel operators",
    "Results within 30 days",
];

export default function FinalCTA() {
    const layoutRef = useRef<HTMLDivElement>(null);
    const headingRef = useRef<HTMLDivElement>(null);
    const questionRef = useRef<HTMLSpanElement>(null);
    const ctaRef = useRef<HTMLAnchorElement>(null);
    const [arrow, setArrow] = useState<{ curve: string; head: string } | null>(null);

    useEffect(() => {
        const updateArrow = () => {
            const layout = layoutRef.current;
            const heading = headingRef.current;
            const question = questionRef.current;
            const cta = ctaRef.current;
            if (!layout || !heading || !cta) return;

            const layoutRect = layout.getBoundingClientRect();
            const headingRect = heading.getBoundingClientRect();
            const questionRect = question?.getBoundingClientRect();
            const ctaRect = cta.getBoundingClientRect();

            const startX = questionRect
                ? questionRect.right - layoutRect.left + 16
                : headingRect.right - layoutRect.left - 34;
            const startY = questionRect
                ? questionRect.top - layoutRect.top + questionRect.height * 0.52
                : headingRect.top - layoutRect.top + headingRect.height * 0.42;
            // Aim at the button edge so the arrowhead stays visible and maps clearly to the CTA.
            const endX = ctaRect.left - layoutRect.left - 12;
            const endY = ctaRect.top - layoutRect.top + ctaRect.height * 0.5;

            // Smooth loop shape: one rounded loop, then clean descent toward the CTA.
            const dx = endX - startX;
            const loopX = startX + dx * 0.54;
            const topY = Math.min(startY, endY) - 118;
            const loopBottomY = topY + 84;
            const tailC2X = endX - 108;
            const tailC2Y = endY - 34;

            const curve = [
                `M ${startX} ${startY}`,
                `C ${startX + dx * 0.2} ${startY - 22}, ${loopX - 96} ${topY + 56}, ${loopX - 30} ${topY + 36}`,
                `S ${loopX + 72} ${topY + 8}, ${loopX + 4} ${topY + 72}`,
                `S ${loopX - 40} ${loopBottomY + 6}, ${loopX - 6} ${loopBottomY}`,
                `S ${tailC2X} ${tailC2Y}, ${endX} ${endY}`,
            ].join(" ");

            const vX = endX - tailC2X;
            const vY = endY - tailC2Y;
            const len = Math.hypot(vX, vY) || 1;
            const uX = vX / len;
            const uY = vY / len;
            const pX = -uY;
            const pY = uX;
            const wing = 9;
            const tail = 18;

            const leftX = endX - uX * tail + pX * wing;
            const leftY = endY - uY * tail + pY * wing;
            const rightX = endX - uX * tail - pX * wing;
            const rightY = endY - uY * tail - pY * wing;

            const head = `M ${leftX} ${leftY} L ${endX} ${endY} L ${rightX} ${rightY}`;
            setArrow({ curve, head });
        };

        updateArrow();
        const ro = new ResizeObserver(updateArrow);
        if (layoutRef.current) ro.observe(layoutRef.current);
        if (headingRef.current) ro.observe(headingRef.current);
        if (questionRef.current) ro.observe(questionRef.current);
        if (ctaRef.current) ro.observe(ctaRef.current);
        window.addEventListener("resize", updateArrow);
        return () => {
            ro.disconnect();
            window.removeEventListener("resize", updateArrow);
        };
    }, []);

    return (
        <section className="relative overflow-hidden" style={{ background: "#0A0F1C" }}>
            {/* Grid overlay */}
            <div className="absolute inset-0 opacity-20"
                style={{
                    backgroundImage: "linear-gradient(rgba(94,187,71,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(94,187,71,0.08) 1px, transparent 1px)",
                    backgroundSize: "48px 48px"
                }} />

            {/* Glow orbs */}
            <div className="absolute inset-0 pointer-events-none">
                <motion.div className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full"
                    style={{ background: "radial-gradient(circle, rgba(94,187,71,0.1) 0%, transparent 65%)" }}
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} />
                <motion.div className="absolute -bottom-32 -right-32 w-[500px] h-[500px] rounded-full"
                    style={{ background: "radial-gradient(circle, rgba(94,187,71,0.06) 0%, transparent 65%)" }}
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 3 }} />
            </div>

            {/* Top divider */}
            <div className="absolute inset-x-0 top-0 h-[2px]"
                style={{ background: "linear-gradient(90deg, transparent, var(--green-500), transparent)" }} />

            <div className="container relative z-10 py-14 md:py-20">
                <motion.div
                    ref={layoutRef}
                    className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-12"
                    initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>

                    {/* Curved arrow from headline to primary CTA */}
                    <svg className="pointer-events-none absolute inset-0 hidden lg:block w-full h-full" aria-hidden="true">
                        {arrow && (
                            <>
                                <path
                                    d={arrow.curve}
                                    fill="none"
                                    stroke="rgba(94,187,71,0.8)"
                                    strokeWidth="2.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeDasharray="5 7"
                                />
                                <path
                                    d={arrow.head}
                                    fill="none"
                                    stroke="rgba(94,187,71,0.8)"
                                    strokeWidth="2.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </>
                        )}
                    </svg>

                    {/* LEFT — headline only */}
                    <div ref={headingRef} className="flex-1 max-w-2xl">
                        {/* Urgency badge */}
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 text-sm font-semibold"
                            style={{ background: "rgba(249,115,22,0.12)", border: "1px solid rgba(249,115,22,0.3)", color: "#FDBA74" }}>
                            <span className="w-2 h-2 rounded-full animate-ping" style={{ background: "var(--orange-400)" }} />
                            Limited to 5 audits per week
                        </div>

                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-5 leading-tight text-white">
                            Ready to Scale Your Shopify Store to{" "}
                            <span className="text-gradient-green">₹10L+/Month</span>
                            <span ref={questionRef} className="text-gradient-green">?</span>
                        </h2>
                    </div>

                    {/* RIGHT — trust points + CTA */}
                    <div className="flex flex-col gap-4 lg:items-end flex-shrink-0">
                        {/* Trust points — right aligned */}
                        <div className="flex flex-col gap-2 lg:items-end mt-2">
                            {trustPoints.map((tp) => (
                                <div key={tp} className="flex items-center gap-2 text-sm" style={{ color: "rgba(255,255,255,0.45)" }}>
                                    <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="var(--green-400)" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                                    </svg>
                                    {tp}
                                </div>
                            ))}
                        </div>

                        <p className="text-xs text-center lg:text-right" style={{ color: "rgba(255,255,255,0.38)" }}>
                            No sales pressure. No contracts.
                        </p>

                        <a ref={ctaRef} href="/free-audit" className="btn btn-primary animate-pulse-glow text-lg px-10 py-4 w-full lg:w-auto mt-1">
                            <span>Book Your Growth Audit</span>
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </a>
                    </div>

                </motion.div>
            </div>
        </section>
    );
}
