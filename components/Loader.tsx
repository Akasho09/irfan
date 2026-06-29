"use client";
// ── Loading Screen — shown for 2.5s on first visit
import { useEffect, useState } from "react";

export default function Loader({ onDone }: { onDone: () => void }) {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPct(p => {
        if (p >= 100) { clearInterval(interval); setTimeout(onDone, 300); return 100; }
        return p + 2;
      });
    }, 44);
    return () => clearInterval(interval);
  }, [onDone]);

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 9999,
      background: "var(--bg-base)",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center", gap: 32,
    }}>
      {/* Animated logo mark */}
      <div style={{ position: "relative", width: 80, height: 80 }}>
        <svg viewBox="0 0 80 80" style={{ position: "absolute", inset: 0 }}>
          <circle cx="40" cy="40" r="36" fill="none" stroke="rgba(59,130,246,0.15)" strokeWidth="2" />
          <circle cx="40" cy="40" r="36" fill="none" stroke="#3B82F6" strokeWidth="2"
            strokeDasharray={`${2 * Math.PI * 36}`}
            strokeDashoffset={`${2 * Math.PI * 36 * (1 - pct / 100)}`}
            strokeLinecap="round"
            style={{ transition: "stroke-dashoffset 0.05s", transformOrigin: "50% 50%", transform: "rotate(-90deg)" }}
          />
        </svg>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: "'Playfair Display', serif", fontSize: 22, color: "var(--accent)", fontWeight: 700 }}>
          M
        </div>
      </div>

      <div style={{ textAlign: "center", display: "flex", flexDirection: "column", gap: 6 }}>
        <p className="section-label" style={{ letterSpacing: "0.3em" }}>Mohammad Irfan Malik</p>
        <p style={{ color: "var(--text-muted)", fontSize: 12 }}>Loading portfolio… {pct}%</p>
      </div>

      {/* Progress bar */}
      <div style={{ width: 200, height: 1, background: "rgba(255,255,255,0.08)", borderRadius: 1, overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${pct}%`, background: "var(--accent)", transition: "width 0.05s",
          boxShadow: "0 0 8px var(--accent-glow)" }} />
      </div>
    </div>
  );
}
