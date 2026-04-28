interface GrowtixLogoProps {
    size?: number;
    /** "light" = on dark backgrounds (white text), "dark" = on light backgrounds (navy text) */
    theme?: "light" | "dark";
    showWordmark?: boolean;
    animate?: boolean;
    className?: string;
}

export default function GrowtixLogo({
    size = 38,
    theme = "light",
    showWordmark = true,
    animate = true,
    className = "",
}: GrowtixLogoProps) {
    const wordColor = theme === "light" ? "#FFFFFF" : "#111827";
    const accentColor = "#5EBB47";

    /* Scale everything relative to `size` */
    const s = size / 38;

    return (
        <div className={`inline-flex items-center gap-0 ${className}`} style={{ lineHeight: 1 }}>

            {/* ── Icon Mark ─────────────────────────────────────────
                A rounded square containing:
                  - 3 rising bars (bar chart)
                  - A diagonal trend arrow that draws on
            ──────────────────────────────────────────────────────── */}
            <svg
                width={size}
                height={size}
                viewBox="0 0 38 38"
                fill="none"
                xmlns="http://www.w3.org/2000/svg">

                {/* Background square */}
                <rect
                    x="0.5" y="0.5" width="37" height="37" rx="10"
                    fill="url(#gx-bg)"
                    stroke={`rgba(94,187,71,${theme === "light" ? "0.35" : "0.25"})`}
                    strokeWidth="0.75"
                />

                {/* Radial glow */}
                <rect
                    x="0.5" y="0.5" width="37" height="37" rx="10"
                    fill="url(#gx-glow)"
                    opacity={animate ? 1 : 0.9}
                />

                {/* Bar 1 — short */}
                <rect x="7" y="25" width="5" height="8" rx="1.5"
                    fill="rgba(255,255,255,0.22)"
                />
                {/* Bar 2 — medium */}
                <rect x="16" y="18" width="5" height="15" rx="1.5"
                    fill="rgba(255,255,255,0.32)"
                />
                {/* Bar 3 — tall */}
                <rect x="25" y="11" width="5" height="22" rx="1.5"
                    fill="rgba(255,255,255,0.45)"
                />

                {/* Trend line */}
                <polyline
                    points="7,26 16,19 25,12 31,8"
                    stroke={accentColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                />
                {/* Arrow tip */}
                <polyline
                    points="27,8 31,8 31,12"
                    stroke={accentColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                />
                {/* Dot at tip */}
                <circle cx="31" cy="8" r="2.5" fill={accentColor} />

                <defs>
                    <linearGradient id="gx-bg" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#0C1628" />
                        <stop offset="100%" stopColor="#121E35" />
                    </linearGradient>
                    <radialGradient id="gx-glow" cx="75%" cy="25%" r="60%">
                        <stop offset="0%" stopColor="rgba(94,187,71,0.15)" />
                        <stop offset="100%" stopColor="rgba(94,187,71,0)" />
                    </radialGradient>
                </defs>
            </svg>

            {/* ── Wordmark ──────────────────────────────────────────
                "Grow" in normal weight + "tix" in green
                with "by Speedocode Systems" as muted subtitle
            ──────────────────────────────────────────────────────── */}
            {showWordmark && (
                <div
                    className="flex flex-col justify-center"
                    style={{ marginLeft: `${8 * s}px` }}>

                    {/* Main wordmark row */}
                    <div
                        className="flex items-baseline"
                        style={{
                            fontFamily: "var(--font-display), system-ui, sans-serif",
                            fontWeight: 800,
                            fontSize: `${size * 0.47}px`,
                            letterSpacing: "-0.03em",
                            lineHeight: 1,
                        }}>
                        <span style={{ color: wordColor }}>Grow</span>
                        <span style={{ color: accentColor }}>tix</span>
                    </div>


                </div>
            )}
        </div>
    );
}
