"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function Contact() {
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError(null);
        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });
            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.error || "Something went wrong");
            }
            setSubmitted(true);
            setFormData({ name: "", email: "", message: "" });
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to send. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="section" style={{ background: "#F9FAFB" }}>
            <div className="container">
                <motion.div
                    className="max-w-5xl mx-auto"
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}>

                    {/* Header */}
                    <div className="text-center mb-12">
                        <span className="inline-block text-xs font-bold uppercase tracking-widest mb-4 px-4 py-1.5 rounded-full"
                            style={{ color: "var(--green-700)", background: "var(--green-50)", border: "1px solid var(--green-200)" }}>
                            Contact Us
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold" style={{ color: "#111827" }}>
                            Get In <span className="text-gradient-green">Touch</span>
                        </h2>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-10 items-start">

                        {/* ── LEFT — contact details ── */}
                        <motion.div
                            className="flex flex-col gap-6"
                            initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}>

                            <div>
                                <h3 className="text-2xl font-bold mb-2" style={{ color: "#111827" }}>
                                    We&apos;d love to hear from you.
                                </h3>
                                <p className="text-sm leading-relaxed" style={{ color: "#6B7280" }}>
                                    Whether you have a question about our services, want to book an audit, or just want to say hello — reach out and we&apos;ll get back to you within 24 hours.
                                </p>
                            </div>

                            {/* Contact cards */}
                            <div className="flex flex-col gap-4">

                                {/* Phone */}
                                <a href="tel:+919361487675"
                                    className="flex items-center gap-4 p-5 rounded-2xl group transition-all duration-200"
                                    style={{ background: "#fff", border: "1px solid #E5E7EB", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
                                    <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                                        style={{ background: "var(--green-50)", border: "1px solid var(--green-200)" }}>
                                        <svg className="w-5 h-5" fill="none" stroke="var(--green-600)" viewBox="0 0 24 24" strokeWidth={1.8}>
                                            <path strokeLinecap="round" strokeLinejoin="round"
                                                d="M2.25 6.338c0 9.114 7.376 16.5 16.5 16.5.966 0 1.89-.09 2.796-.255a.75.75 0 00.539-.903l-1.5-6a.75.75 0 00-.738-.573l-3 .143a.75.75 0 00-.664.63c-.098.568-.28 1.115-.534 1.624-.103.204-.03.452.168.568l.86.497a13.54 13.54 0 01-6.433-6.433l.497.86c.116.198.364.271.568.168.51-.254 1.056-.436 1.624-.534a.75.75 0 00.63-.664l.143-3a.75.75 0 00-.573-.738l-6-1.5a.75.75 0 00-.903.539C2.34 4.448 2.25 5.372 2.25 6.338z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-[10px] uppercase tracking-widest font-bold mb-0.5" style={{ color: "#9CA3AF" }}>Phone / WhatsApp</p>
                                        <p className="font-semibold text-sm" style={{ color: "#111827" }}>+91-9361487675</p>
                                    </div>
                                    <svg className="w-4 h-4 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="#9CA3AF" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </a>

                                {/* Email */}
                                <a href="mailto:speedocode.systems@gmail.com"
                                    className="flex items-center gap-4 p-5 rounded-2xl group transition-all duration-200"
                                    style={{ background: "#fff", border: "1px solid #E5E7EB", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
                                    <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                                        style={{ background: "var(--green-50)", border: "1px solid var(--green-200)" }}>
                                        <svg className="w-5 h-5" fill="none" stroke="var(--green-600)" viewBox="0 0 24 24" strokeWidth={1.8}>
                                            <path strokeLinecap="round" strokeLinejoin="round"
                                                d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-[10px] uppercase tracking-widest font-bold mb-0.5" style={{ color: "#9CA3AF" }}>Email</p>
                                        <p className="font-semibold text-sm" style={{ color: "#111827" }}>speedocode.systems@gmail.com</p>
                                    </div>
                                    <svg className="w-4 h-4 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="#9CA3AF" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </a>
                            </div>

                            {/* Response time */}
                            <div className="flex items-center gap-3 px-4 py-3 rounded-xl"
                                style={{ background: "var(--green-50)", border: "1px solid var(--green-200)" }}>
                                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse flex-shrink-0" />
                                <p className="text-sm" style={{ color: "var(--green-700)" }}>
                                    We typically respond within <strong>2–4 hours</strong> during business hours.
                                </p>
                            </div>
                        </motion.div>

                        {/* ── RIGHT — form ── */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }} transition={{ delay: 0.15 }}>

                            {submitted ? (
                                <div className="text-center py-16 px-8 rounded-2xl"
                                    style={{ background: "#fff", border: "1px solid #E5E7EB" }}>
                                    <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
                                        style={{ background: "var(--green-50)", border: "1px solid var(--green-200)" }}>
                                        <svg className="w-7 h-7" fill="none" stroke="var(--green-600)" viewBox="0 0 24 24" strokeWidth={2.5}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <h3 className="text-xl font-bold mb-1">Message Sent!</h3>
                                    <p className="text-sm mb-6" style={{ color: "#6B7280" }}>We&apos;ll get back to you within 24 hours.</p>
                                    <button onClick={() => setSubmitted(false)}
                                        className="text-sm underline underline-offset-2"
                                        style={{ color: "var(--green-700)" }}>
                                        Send another message
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit}
                                    className="rounded-2xl p-8 space-y-5"
                                    style={{ background: "#fff", border: "1px solid #E5E7EB", boxShadow: "0 4px 24px rgba(0,0,0,0.05)" }}>

                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-semibold mb-1.5" style={{ color: "#374151" }}>Name</label>
                                            <input type="text" required value={formData.name}
                                                onChange={e => setFormData({ ...formData, name: e.target.value })}
                                                placeholder="Your name" />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-semibold mb-1.5" style={{ color: "#374151" }}>Email</label>
                                            <input type="email" required value={formData.email}
                                                onChange={e => setFormData({ ...formData, email: e.target.value })}
                                                placeholder="you@email.com" />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-semibold mb-1.5" style={{ color: "#374151" }}>Message</label>
                                        <textarea required rows={5} value={formData.message}
                                            onChange={e => setFormData({ ...formData, message: e.target.value })}
                                            placeholder="How can we help you?"
                                            className="resize-none" />
                                    </div>

                                    {error && (
                                        <p className="text-xs p-3 rounded-lg"
                                            style={{ background: "rgba(239,68,68,0.06)", border: "1px solid rgba(239,68,68,0.2)", color: "#DC2626" }}>
                                            {error}
                                        </p>
                                    )}

                                    <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full">
                                        {isSubmitting ? (
                                            <>
                                                <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                                </svg>
                                                Sending...
                                            </>
                                        ) : (
                                            <>
                                                <span>Send Message</span>
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                                </svg>
                                            </>
                                        )}
                                    </button>
                                </form>
                            )}
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
