"use client";
// ── Experience & Education — timeline layout
import { useReveal } from "@/hooks/useReveal";
import { EXPERIENCE } from "@/app/data";
import { Briefcase, GraduationCap } from "lucide-react";

export default function Experience() {
  const { ref, visible } = useReveal();

  return (
    <section id="experience" style={{ padding: "120px 24px" }}>
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 72 }}>
          <p className="section-label" style={{ marginBottom: 12 }}>— Journey</p>
          <h2 className="display-heading" style={{ fontSize: "clamp(2rem,4vw,3rem)" }}>
            Experience &amp; <em style={{ color: "var(--accent)" }}>Education</em>
          </h2>
        </div>

        <div ref={ref} style={{ position: "relative",
          opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(28px)",
          transition: "all 0.8s cubic-bezier(0.16,1,0.3,1)",
        }}>
          {/* Vertical line */}
          <div style={{
            position: "absolute", left: 22, top: 0, bottom: 0,
            width: 1, background: "linear-gradient(to bottom, var(--accent), transparent)",
          }} />

          {EXPERIENCE.map((item, i) => (
            <div key={i} style={{
              display: "flex", gap: 28, marginBottom: 48,
              opacity: visible ? 1 : 0, transition: `all 0.6s ${i * 0.1}s`,
              transform: visible ? "none" : "translateX(-20px)",
            }}>
              {/* Icon dot */}
              <div style={{ flexShrink: 0, width: 44, height: 44, borderRadius: "50%",
                background: item.type === "work" ? "var(--accent)" : "var(--bg-surface)",
                border: item.type === "work" ? "none" : "2px solid var(--accent)",
                display: "flex", alignItems: "center", justifyContent: "center",
                color: item.type === "work" ? "#fff" : "var(--accent)",
                boxShadow: item.type === "work" ? "0 0 16px var(--accent-glow)" : "none",
                zIndex: 1,
              }}>
                {item.type === "work" ? <Briefcase size={18} /> : <GraduationCap size={18} />}
              </div>

              {/* Content */}
              <div className="glass" style={{ flex: 1, padding: "22px 24px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8, marginBottom: 6 }}>
                  <span className="section-label">{item.date}</span>
                  <span style={{ fontSize: 11, padding: "3px 10px", borderRadius: 100,
                    background: item.type === "work" ? "var(--accent-dim)" : "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    color: item.type === "work" ? "var(--accent-light)" : "var(--text-muted)" }}>
                    {item.type === "work" ? "Work" : "Education"}
                  </span>
                </div>
                <h3 style={{ fontWeight: 700, fontSize: 16, marginBottom: 4 }}>{item.title}</h3>
                <p style={{ color: "var(--accent)", fontSize: 13, marginBottom: 10 }}>{item.org}</p>
                <p style={{ color: "var(--text-sub)", fontSize: 13, lineHeight: 1.7 }}>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
