"use client";

import { motion } from "framer-motion";

const testimonials = [
    {
        quote: "Growtix helped us scale from ₹2L to ₹9L in just 90 days. They didn't just run ads — they rebuilt our entire funnel, email sequences, and product pages. Revenue went 4x and we're actually profitable now.",
        name: "Rahul K.",
        role: "Founder, D2C Apparel Brand",
        result: "₹2L → ₹9L/mo",
        metric: "4x Revenue in 90 Days",
    },
    {
        quote: "Finally someone who understands Shopify inside-out. Our ROAS went from 1.4x to 4.2x within 45 days. We started scaling profitably for the first time — every rupee we spend now earns 4x back.",
        name: "Priya S.",
        role: "Co-founder, Beauty & Skincare",
        result: "1.4x → 4.2x ROAS",
        metric: "ROAS 3x in 45 Days",
    },
    {
        quote: "The retention flows alone added ₹2L/month in repeat revenue we were completely missing. We went from 5% repeat rate to 38% — Growtix identified that leak in the very first audit call.",
        name: "Arjun M.",
        role: "CEO, Health Supplements",
        result: "+₹2L/mo Retention",
        metric: "5% → 38% Repeat Rate",
    },
];

export default function Testimonials() {
    return (
        <section className="section" style={{ background: "var(--bg-offwhite)" }}>
            <div className="container">
                <div className="text-center mb-14">
                    <motion.span className="inline-block text-xs font-bold uppercase tracking-widest mb-4 px-4 py-1.5 rounded-full"
                        style={{ color: "var(--green-700)", background: "var(--green-50)", border: "1px solid var(--green-200)" }}
                        initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                        What Founders Say
                    </motion.span>
                    <motion.h2 className="text-4xl md:text-5xl font-bold mb-4"
                        initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }} transition={{ delay: 0.1 }}>
                        Trusted by{" "}
                        <span className="text-gradient-green">Shopify Founders</span>
                    </motion.h2>
                </div>

                <div className="grid md:grid-cols-3 gap-7 max-w-5xl mx-auto">
                    {testimonials.map((t, i) => (
                        <motion.div key={i} className="card p-7 flex flex-col"
                            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                            {/* Stars */}
                            <div className="flex gap-1 mb-3">
                                {[...Array(5)].map((_, j) => (
                                    <svg key={j} className="w-4 h-4" fill="var(--green-500)" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                ))}
                            </div>
                            {/* Metric highlight */}
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-4"
                                style={{ background: "var(--green-50)", border: "1px solid var(--green-200)" }}>
                                <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: "var(--green-500)" }} />
                                <span className="text-xs font-bold" style={{ color: "var(--green-700)" }}>{t.metric}</span>
                            </div>
                            {/* Quote */}
                            <p className="text-sm leading-relaxed flex-1 mb-6" style={{ color: "var(--text-body)" }}>
                                &ldquo;{t.quote}&rdquo;
                            </p>
                            {/* Attribution */}
                            <div className="flex items-center justify-between pt-4" style={{ borderTop: "1px solid var(--border-subtle)" }}>
                                <div>
                                    <p className="font-bold text-sm">{t.name}</p>
                                    <p className="text-xs" style={{ color: "var(--text-muted)" }}>{t.role}</p>
                                </div>
                                <span className="text-xs font-bold px-3 py-1 rounded-full"
                                    style={{ color: "var(--green-700)", background: "var(--green-50)", border: "1px solid var(--green-200)" }}>
                                    {t.result}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
