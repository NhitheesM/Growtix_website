"use client";

import { motion } from "framer-motion";

const auditIncludes = [
    { title: "Complete Store & Funnel Analysis", desc: "We audit your entire Shopify store — from homepage to checkout" },
    { title: "Ad Account Audit", desc: "If you're running ads, we'll find what's wasting budget and what's working" },
    { title: "Top 3 Revenue Leaks", desc: "The exact points where your store is losing sales — with fixes" },
    { title: "Custom Growth Roadmap", desc: "A step-by-step plan to scale your store profitably in 90 days" },
    { title: "Competitor Benchmarking", desc: "See how you stack up against top-performing stores in your niche" },
];

export default function GrowthAuditOffer() {
    return (
        <section className="section" style={{ background: "var(--bg-white)" }}>
            <div className="container">
                <motion.div
                    className="max-w-4xl mx-auto rounded-3xl p-px"
                    style={{ background: "linear-gradient(135deg, rgba(94,187,71,0.5), rgba(17,24,39,0.2), rgba(94,187,71,0.3))" }}
                    initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}>
                    <div className="rounded-3xl p-10 md:p-14" style={{ background: "#FFFFFF" }}>
                        <div className="text-center mb-10">
                            <motion.span className="inline-block text-xs font-bold uppercase tracking-widest mb-4 px-4 py-1.5 rounded-full"
                                style={{ color: "var(--green-700)", background: "var(--green-50)", border: "1px solid var(--green-200)" }}
                                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                                Free Offer
                            </motion.span>
                            <h2 className="text-3xl md:text-4xl font-bold mb-3">
                                Free Shopify{" "}
                                <span className="text-gradient-green">Growth Audit</span>
                            </h2>
                            <p className="text-base mb-4" style={{ color: "var(--text-body)" }}>
                                Get a complete diagnosis of your store&apos;s growth potential — on us.
                            </p>
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold"
                                style={{ background: "var(--green-50)", border: "1px solid var(--green-200)", color: "var(--green-700)" }}>
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                </svg>
                                No commitment. Actionable insights.
                            </div>
                        </div>

                        <div className="space-y-4 mb-10">
                            {auditIncludes.map((item, i) => (
                                <motion.div key={i} className="flex items-start gap-4 p-4 rounded-xl transition-colors hover:bg-green-50/50"
                                    initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                                    <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                                        style={{ background: "var(--green-50)", border: "1px solid var(--green-200)" }}>
                                        <svg className="w-4 h-4" fill="none" stroke="var(--green-600)" viewBox="0 0 24 24" strokeWidth={2.5}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-sm mb-0.5">{item.title}</h4>
                                        <p className="text-sm" style={{ color: "var(--text-body)" }}>{item.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <div className="text-center">
                            <a href="/free-audit" className="btn btn-primary animate-pulse-glow text-lg px-10 py-4">
                                <span>Book Your Free Growth Audit</span>
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </a>
                            <p className="mt-4 text-xs" style={{ color: "var(--text-muted)" }}>
                                No payment required. No obligations. Just actionable insights.
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
