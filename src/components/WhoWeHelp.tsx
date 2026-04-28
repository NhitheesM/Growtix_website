"use client";

import { motion } from "framer-motion";

const weWorkWith = [
    "Shopify brands doing ₹1L+/month in revenue",
    "Founders with a proven product ready to scale",
    "Brands ready to invest in a real growth system",
    "Stores with product-market fit and repeat potential",
];

const weDontWorkWith = [
    "Beginners with no sales history yet",
    "Brands not ready to invest in growth",
    "Low-budget testing — we scale, not experiment",
    "Dropshipping stores with no brand identity",
];

export default function WhoThisIsFor() {
    return (
        <section id="who-this-is-for" className="section" style={{ background: "var(--bg-offwhite)" }}>
            <div className="absolute inset-x-0 top-0 h-px"
                style={{ background: "linear-gradient(90deg, transparent, rgba(94,187,71,0.3), transparent)" }} />

            <div className="container relative z-10">
                <div className="text-center mb-14">
                    <motion.span className="inline-block text-xs font-bold uppercase tracking-widest mb-4 px-4 py-1.5 rounded-full"
                        style={{ color: "var(--navy-700)", background: "var(--navy-50)", border: "1px solid var(--navy-200)" }}
                        initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                        Is This For You?
                    </motion.span>
                    <motion.h2 className="text-4xl md:text-5xl font-bold mb-4"
                        initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }} transition={{ delay: 0.1 }}>
                        Who This Is{" "}
                        <span className="text-gradient-green">For</span>
                    </motion.h2>
                    <motion.p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--text-body)" }}
                        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                        transition={{ delay: 0.2 }}>
                        We&apos;re selective about who we partner with — because we go all-in on every brand we work with.
                    </motion.p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {/* We work with */}
                    <motion.div className="card p-8"
                        initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}>
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 rounded-full flex items-center justify-center"
                                style={{ background: "var(--green-50)", border: "1px solid var(--green-200)" }}>
                                <svg className="w-5 h-5" fill="none" stroke="var(--green-600)" viewBox="0 0 24 24" strokeWidth={2.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold" style={{ color: "var(--green-700)" }}>We work with</h3>
                        </div>
                        <ul className="space-y-4">
                            {weWorkWith.map((item) => (
                                <li key={item} className="flex items-start gap-3">
                                    <svg className="w-4 h-4 flex-shrink-0 mt-0.5" fill="none" stroke="var(--green-500)" viewBox="0 0 24 24" strokeWidth={2.5}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span className="text-sm leading-relaxed" style={{ color: "var(--text-body)" }}>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* We don't work with */}
                    <motion.div className="card p-8"
                        initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }} transition={{ delay: 0.1 }}>
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 rounded-full flex items-center justify-center"
                                style={{ background: "rgba(239,68,68,0.06)", border: "1px solid rgba(239,68,68,0.15)" }}>
                                <svg className="w-5 h-5" fill="none" stroke="#EF4444" viewBox="0 0 24 24" strokeWidth={2.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold" style={{ color: "#DC2626" }}>We don&apos;t work with</h3>
                        </div>
                        <ul className="space-y-4">
                            {weDontWorkWith.map((item) => (
                                <li key={item} className="flex items-start gap-3">
                                    <svg className="w-4 h-4 flex-shrink-0 mt-0.5" fill="none" stroke="#EF4444" viewBox="0 0 24 24" strokeWidth={2.5}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                    <span className="text-sm leading-relaxed" style={{ color: "var(--text-body)" }}>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
