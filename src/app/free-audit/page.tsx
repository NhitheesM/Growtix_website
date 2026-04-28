"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import logo from "@/images/logo.svg";

const auditAreas = [
    {
        id: "ads",
        title: "Ad Performance",
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
            </svg>
        ),
    },
    {
        id: "conversion",
        title: "Store CRO",
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
            </svg>
        ),
    },
    {
        id: "retention",
        title: "Retention",
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182" />
            </svg>
        ),
    },
    {
        id: "funnel",
        title: "Funnel Leaks",
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 01-.659 1.591l-5.432 5.432a2.25 2.25 0 00-.659 1.591v2.927a2.25 2.25 0 01-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 00-.659-1.591L3.659 7.409A2.25 2.25 0 013 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0112 3z" />
            </svg>
        ),
    },
];

const revenueRanges = [
    "₹1L - ₹3L/month",
    "₹3L - ₹10L/month",
    "₹10L - ₹50L/month",
    "₹50L+/month",
];

const biggestChallenges = [
    "Ads not profitable (low ROAS)",
    "Low conversion rate on store",
    "Customers don't come back",
    "Can't scale without margins shrinking",
    "No email/SMS flows set up",
    "Product pages not converting",
    "High cart abandonment",
];

export default function FreeAuditPage() {
    const [step, setStep] = useState(1);
    const totalSteps = 3;

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        storeUrl: "",
        revenue: "",
        challenges: [] as string[],
        currentAds: "",
        emailTool: "",
        additionalContext: "",
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const toggleChallenge = (challenge: string) => {
        setFormData(prev => ({
            ...prev,
            challenges: prev.challenges.includes(challenge)
                ? prev.challenges.filter(c => c !== challenge)
                : [...prev.challenges, challenge]
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError(null);

        try {
            const response = await fetch('/api/free-audit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...formData, reviewType: "growth-audit" }),
            });

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.error || 'Something went wrong');
            }

            setSubmitted(true);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to submit. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen" style={{ background: "var(--bg-white)" }}>
            {/* Navigation */}
            <nav className="fixed top-0 left-0 right-0 z-50 py-4"
                style={{ background: "rgba(255,255,255,0.95)", backdropFilter: "blur(16px)", borderBottom: "1px solid var(--border-subtle)" }}>
                <div className="container flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-3">
                        <Image src={logo} alt="Growtix" width={38} height={38} className="rounded-lg" />
                        <span className="text-lg font-bold">Growtix</span>
                    </Link>
                    <Link href="/" className="text-sm transition-colors hover:text-green-600 flex items-center gap-1"
                        style={{ color: "var(--text-body)" }}>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        Back to Home
                    </Link>
                </div>
            </nav>

            {/* Hero */}
            <section className="pt-32 pb-12 relative overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl" style={{ background: "rgba(94,187,71,0.08)" }} />
                    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl" style={{ background: "rgba(94,187,71,0.04)" }} />
                    <div className="dot-grid absolute inset-0 opacity-20" />
                </div>

                <div className="container relative z-10 text-center max-w-3xl mx-auto">
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 text-sm font-semibold"
                            style={{ background: "var(--green-50)", border: "1px solid var(--green-200)", color: "var(--green-700)" }}>
                            <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: "var(--green-500)" }} />
                            100% Free · No Obligation · Response Within 24hr
                        </div>

                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                            Free Shopify{" "}
                            <span className="text-gradient-green">Growth Audit</span>
                        </h1>

                        <p className="text-xl mb-4" style={{ color: "var(--text-body)" }}>
                            Tell us about your store. We&apos;ll analyze exactly where you&apos;re leaving revenue on the table and give you a custom growth roadmap.
                        </p>
                        <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                            Takes about 3 minutes. No fluff — just actionable insights for your Shopify store.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* What We Audit */}
            <section className="pb-12">
                <div className="container max-w-4xl mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {auditAreas.map((area) => (
                            <div key={area.id} className="card p-5 text-center">
                                <div className="w-11 h-11 rounded-xl flex items-center justify-center mx-auto mb-3"
                                    style={{ background: "var(--green-50)", border: "1px solid var(--green-200)", color: "var(--green-700)" }}>
                                    {area.icon}
                                </div>
                                <p className="font-semibold text-sm">{area.title}</p>
                            </div>
                        ))}
                    </div>
                    <p className="text-center text-sm mt-4" style={{ color: "var(--text-muted)" }}>
                        We audit all 4 pillars of your Shopify growth engine
                    </p>
                </div>
            </section>

            {/* Multi-Step Form */}
            <section id="audit-form" className="pb-20 scroll-mt-20">
                <div className="container max-w-2xl mx-auto">
                    {submitted ? (
                        <motion.div className="card p-12 text-center" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
                            <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
                                style={{ background: "var(--green-50)", border: "1px solid var(--green-200)" }}>
                                <svg className="w-10 h-10" fill="var(--green-600)" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <h2 className="text-3xl font-bold mb-4">Audit Request Received!</h2>
                            <p className="text-lg mb-2" style={{ color: "var(--text-body)" }}>
                                We&apos;ll review your Shopify store and get back within <strong>24 hours</strong> with specific growth recommendations.
                            </p>
                            <p className="text-sm mb-8" style={{ color: "var(--text-muted)" }}>
                                Check your inbox at {formData.email}
                            </p>
                            <Link href="/" className="btn btn-secondary">Return to Homepage</Link>
                        </motion.div>
                    ) : (
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                            {/* Progress Bar */}
                            <div className="mb-8">
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-sm" style={{ color: "var(--text-body)" }}>Step {step} of {totalSteps}</span>
                                    <span className="text-sm" style={{ color: "var(--text-muted)" }}>{Math.round((step / totalSteps) * 100)}% complete</span>
                                </div>
                                <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "var(--navy-100)" }}>
                                    <motion.div
                                        className="h-full rounded-full"
                                        style={{ background: "linear-gradient(90deg, var(--green-500), var(--green-400))" }}
                                        initial={{ width: "33%" }}
                                        animate={{ width: `${(step / totalSteps) * 100}%` }}
                                        transition={{ duration: 0.4 }}
                                    />
                                </div>
                            </div>

                            <form onSubmit={handleSubmit} className="card p-8">

                                {/* Step 1 */}
                                {step === 1 && (
                                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                                        <div>
                                            <h2 className="text-2xl font-bold mb-1">Tell us about your store</h2>
                                            <p className="text-sm" style={{ color: "var(--text-body)" }}>Basic info so we can personalise your audit.</p>
                                        </div>
                                        <div className="grid md:grid-cols-2 gap-6">
                                            <div>
                                                <label className="block text-sm font-medium mb-2">Your Name <span style={{ color: "var(--green-600)" }}>*</span></label>
                                                <input type="text" required value={formData.name}
                                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                    placeholder="Your Name" />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium mb-2">Email <span style={{ color: "var(--green-600)" }}>*</span></label>
                                                <input type="email" required value={formData.email}
                                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                    placeholder="you@brand.com" />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium mb-2">Shopify Store URL <span style={{ color: "var(--green-600)" }}>*</span></label>
                                            <input type="url" required value={formData.storeUrl}
                                                onChange={(e) => setFormData({ ...formData, storeUrl: e.target.value })}
                                                placeholder="https://yourstore.myshopify.com" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium mb-2">Monthly Revenue <span style={{ color: "var(--green-600)" }}>*</span></label>
                                            <select required value={formData.revenue}
                                                onChange={(e) => setFormData({ ...formData, revenue: e.target.value })}
                                                className="appearance-none">
                                                <option value="">Select your monthly revenue</option>
                                                {revenueRanges.map(r => <option key={r} value={r}>{r}</option>)}
                                            </select>
                                        </div>
                                        <button type="button"
                                            onClick={() => formData.name && formData.email && formData.storeUrl && formData.revenue && setStep(2)}
                                            className="btn btn-primary w-full">
                                            Continue
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                            </svg>
                                        </button>
                                    </motion.div>
                                )}

                                {/* Step 2 */}
                                {step === 2 && (
                                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                                        <div>
                                            <h2 className="text-2xl font-bold mb-1">Your biggest growth challenges</h2>
                                            <p className="text-sm" style={{ color: "var(--text-body)" }}>Select all that apply — helps us focus the audit.</p>
                                        </div>
                                        <div className="space-y-3">
                                            {biggestChallenges.map((challenge) => (
                                                <button key={challenge} type="button" onClick={() => toggleChallenge(challenge)}
                                                    className="w-full text-left px-4 py-3 rounded-lg border transition-all flex items-center gap-3"
                                                    style={{
                                                        borderColor: formData.challenges.includes(challenge) ? "var(--green-500)" : "var(--border-default)",
                                                        background: formData.challenges.includes(challenge) ? "var(--green-50)" : "var(--bg-white)",
                                                    }}>
                                                    <span className="w-5 h-5 rounded border flex-shrink-0 flex items-center justify-center transition-all"
                                                        style={{
                                                            background: formData.challenges.includes(challenge) ? "var(--green-500)" : "transparent",
                                                            borderColor: formData.challenges.includes(challenge) ? "var(--green-500)" : "var(--border-default)",
                                                        }}>
                                                        {formData.challenges.includes(challenge) && (
                                                            <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                                            </svg>
                                                        )}
                                                    </span>
                                                    <span className="text-sm" style={{ color: "var(--text-body)" }}>{challenge}</span>
                                                </button>
                                            ))}
                                        </div>
                                        <div className="flex gap-4">
                                            <button type="button" onClick={() => setStep(1)} className="btn btn-secondary flex-1">Back</button>
                                            <button type="button" onClick={() => formData.challenges.length > 0 && setStep(3)}
                                                className="btn btn-primary flex-[2]">
                                                Continue
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                                </svg>
                                            </button>
                                        </div>
                                    </motion.div>
                                )}

                                {/* Step 3 */}
                                {step === 3 && (
                                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                                        <div>
                                            <h2 className="text-2xl font-bold mb-1">Current growth setup</h2>
                                            <p className="text-sm" style={{ color: "var(--text-body)" }}>Helps us give specific, relevant recommendations.</p>
                                        </div>
                                        <div className="grid md:grid-cols-2 gap-6">
                                            <div>
                                                <label className="block text-sm font-medium mb-2">Running ads?</label>
                                                <select value={formData.currentAds}
                                                    onChange={(e) => setFormData({ ...formData, currentAds: e.target.value })}
                                                    className="appearance-none">
                                                    <option value="">Select</option>
                                                    <option value="meta">Meta Ads only</option>
                                                    <option value="google">Google Ads only</option>
                                                    <option value="both">Both Meta & Google</option>
                                                    <option value="none">Not running ads</option>
                                                </select>
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium mb-2">Email marketing tool?</label>
                                                <select value={formData.emailTool}
                                                    onChange={(e) => setFormData({ ...formData, emailTool: e.target.value })}
                                                    className="appearance-none">
                                                    <option value="">Select</option>
                                                    <option value="klaviyo">Klaviyo</option>
                                                    <option value="mailchimp">Mailchimp</option>
                                                    <option value="shopify-email">Shopify Email</option>
                                                    <option value="other">Other</option>
                                                    <option value="none">None</option>
                                                </select>
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium mb-2">Anything else? <span style={{ color: "var(--text-muted)" }}>(optional)</span></label>
                                            <textarea rows={4} value={formData.additionalContext}
                                                onChange={(e) => setFormData({ ...formData, additionalContext: e.target.value })}
                                                placeholder="Specific goals, constraints, or context that would help us..." className="resize-none" />
                                        </div>
                                        <div className="flex flex-wrap gap-4 py-2 text-sm" style={{ color: "var(--text-body)" }}>
                                            {["No spam, ever.", "Response within 24hr.", "100% free."].map(point => (
                                                <div key={point} className="flex items-center gap-2">
                                                    <svg className="w-4 h-4" fill="var(--green-500)" viewBox="0 0 20 20">
                                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                                    </svg>
                                                    {point}
                                                </div>
                                            ))}
                                        </div>
                                        {error && (
                                            <div className="p-4 rounded-lg text-sm" style={{ background: "rgba(239,68,68,0.06)", border: "1px solid rgba(239,68,68,0.2)", color: "#DC2626" }}>{error}</div>
                                        )}
                                        <div className="flex gap-4">
                                            <button type="button" onClick={() => setStep(2)} className="btn btn-secondary flex-1">Back</button>
                                            <button type="submit" disabled={isSubmitting} className="btn btn-primary flex-[2]">
                                                {isSubmitting ? (
                                                    <>
                                                        <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                                        </svg>
                                                        Submitting...
                                                    </>
                                                ) : (
                                                    <>
                                                        Get My Free Growth Audit
                                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                                        </svg>
                                                    </>
                                                )}
                                            </button>
                                        </div>
                                    </motion.div>
                                )}
                            </form>
                        </motion.div>
                    )}
                </div>
            </section>

            {/* Footer */}
            <footer className="py-8" style={{ borderTop: "1px solid var(--border-subtle)" }}>
                <div className="container text-center text-sm" style={{ color: "var(--text-muted)" }}>
                    © {new Date().getFullYear()} Growtix by Speedocode Systems. All rights reserved.
                </div>
            </footer>
        </div>
    );
}
