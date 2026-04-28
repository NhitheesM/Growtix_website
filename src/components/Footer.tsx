import Link from "next/link";
import GrowtixLogo from "@/components/GrowtixLogo";

export default function Footer() {
    const year = new Date().getFullYear();
    return (
        <footer style={{ background: "#080C18", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
            <div className="container" style={{ paddingTop: "3.5rem", paddingBottom: "3.5rem" }}>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16">
                    {/* Brand */}
                    <div className="lg:col-span-1">
                        <Link href="/" className="flex items-center mb-6">
                            <GrowtixLogo size={34} theme="light" animate={false} />
                        </Link>
                        <p className="text-sm leading-relaxed mb-7" style={{ color: "rgba(255,255,255,0.50)" }}>
                            Shopify Growth Operators. We build and run your entire growth engine.
                        </p>
                        <a href="mailto:speedocode.systems@gmail.com"
                            className="text-sm transition-colors hover:text-white"
                            style={{ color: "rgba(255,255,255,0.35)" }}>
                            speedocode.systems@gmail.com
                        </a>
                    </div>

                    {/* Growth Engine */}
                    <div>
                        <h4 className="text-sm font-bold uppercase tracking-wider mb-7"
                            style={{ color: "var(--green-400)" }}>Growth Engine</h4>
                        <nav className="flex flex-col gap-4">
                            {[
                                { href: "#growth-engine", label: "Acquisition (Ads)" },
                                { href: "#growth-engine", label: "Conversion (CRO)" },
                                { href: "#growth-engine", label: "Retention (Email/SMS)" },
                            ].map((l) => (
                                <a key={l.label} href={l.href}
                                    className="text-sm transition-colors hover:text-white"
                                    style={{ color: "rgba(255,255,255,0.48)" }}>
                                    {l.label}
                                </a>
                            ))}
                        </nav>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 className="text-sm font-bold uppercase tracking-wider mb-7"
                            style={{ color: "var(--green-400)" }}>Company</h4>
                        <nav className="flex flex-col gap-4">
                            {[
                                { href: "#how-it-works", label: "How It Works" },
                                { href: "#results", label: "Results" },
                                { href: "#contact", label: "Contact" },
                            ].map((l) => (
                                <a key={l.href} href={l.href}
                                    className="text-sm transition-colors hover:text-white"
                                    style={{ color: "rgba(255,255,255,0.48)" }}>
                                    {l.label}
                                </a>
                            ))}
                        </nav>
                    </div>

                    {/* CTA col */}
                    <div>
                        <h4 className="text-sm font-bold uppercase tracking-wider mb-7"
                            style={{ color: "var(--green-400)" }}>Get Started</h4>
                        <p className="text-sm mb-7" style={{ color: "rgba(255,255,255,0.45)" }}>
                            Find out where your Shopify store is losing revenue — for free. No obligation.
                        </p>
                        <Link href="/free-audit" className="btn btn-primary py-2.5 px-5 text-sm w-full md:w-auto">
                            Book Growth Audit
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Bottom bar */}
            <div style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }}>
                <div className="container py-8 flex flex-col md:flex-row justify-between items-center gap-3">
                    <p className="text-xs" style={{ color: "rgba(255,255,255,0.30)" }}>
                        © {year} Growtix by Speedocode Systems. All rights reserved.
                    </p>
                    <p className="text-xs" style={{ color: "rgba(255,255,255,0.30)" }}>
                        Shopify Growth Operators — Scale Profitably
                    </p>
                </div>
            </div>
        </footer>
    );
}
