"use client";
// ── About Section
import { useReveal } from "@/hooks/useReveal";
import { PERSONAL, MARQUEE_ITEMS } from "@/app/data";
import { MapPin, User, Briefcase, Target } from "lucide-react";

export default function About() {
  const { ref, visible } = useReveal();

  const stats = [
    { icon: <User size={16}/>,      label: "Age",        value: PERSONAL.age      },
    { icon: <MapPin size={16}/>,    label: "Location",   value: PERSONAL.location },
    { icon: <Briefcase size={16}/>, label: "Role",       value: "Designer"        },
    { icon: <Target size={16}/>,    label: "Focus",      value: "Brand & Digital" },
  ];

  return (
    <section id="about" style={{ padding: "120px 24px", maxWidth: 1100, margin: "0 auto" }}>
      {/* Marquee */}
      <div style={{ overflow: "hidden", marginBottom: 80, opacity: 0.4 }}>
        <div className="marquee-inner">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} style={{
              padding: "0 32px", fontSize: 13, letterSpacing: "0.2em",
              textTransform: "uppercase", fontFamily: "'JetBrains Mono',monospace",
              color: "var(--text-sub)",
              borderRight: "1px solid var(--border-glass)",
              whiteSpace: "nowrap",
            }}>{item}</span>
          ))}
        </div>
      </div>

      <div ref={ref} style={{
        display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "start",
        opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(28px)",
        transition: "all 0.8s cubic-bezier(0.16,1,0.3,1)",
      }} className="about-grid">

        {/* Left */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <p className="section-label">— About Me</p>
          <h2 className="display-heading" style={{ fontSize: "clamp(2rem,4vw,3rem)", lineHeight: 1.1, letterSpacing: "-0.02em" }}>
            Crafting <em style={{ color: "var(--accent)" }}>premium</em><br/>digital identities
          </h2>
          {PERSONAL.bio.split("\n\n").map((para, i) => (
            <p key={i} style={{ color: "var(--text-sub)", lineHeight: 1.8, fontSize: 15 }}>{para}</p>
          ))}
          <a href="#contact" className="btn-primary" style={{ width: "fit-content", marginTop: 8 }}>
            Let's Work Together
          </a>
        </div>

        {/* Right */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {/* Stat grid */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {stats.map(s => (
              <div key={s.label} className="glass" style={{ padding: "20px 22px" }}>
                <div style={{ color: "var(--accent)", marginBottom: 10 }}>{s.icon}</div>
                <p style={{ color: "var(--text-muted)", fontSize: 11, letterSpacing: "0.1em", marginBottom: 4 }}>
                  {s.label.toUpperCase()}
                </p>
                <p style={{ fontWeight: 600, fontSize: 15 }}>{s.value}</p>
              </div>
            ))}
          </div>

          {/* Goals card */}
          <div className="glass" style={{ padding: "24px" }}>
            <p className="section-label" style={{ marginBottom: 12 }}>Goals & Vision</p>
            <p style={{ color: "var(--text-sub)", lineHeight: 1.7, fontSize: 14 }}>
              {/* ← Edit this text */}
              To build a globally recognised creative studio at the intersection of AI, fashion, and digital design — delivering premium brand experiences that are visually unforgettable.
            </p>
          </div>

          {/* Progress chips */}
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {["Open to Remote", "Freelance Ready", "Collab Friendly"].map(tag => (
              <span key={tag} style={{
                padding: "6px 14px", borderRadius: 100,
                background: "var(--accent-dim)", border: "1px solid rgba(59,130,246,0.3)",
                color: "var(--accent-light)", fontSize: 12, fontWeight: 500,
              }}>{tag}</span>
            ))}
          </div>
        </div>
      </div>

      <style>{`@media(max-width:768px){.about-grid{grid-template-columns:1fr !important;gap:40px !important}}`}</style>
    </section>
  );
}
