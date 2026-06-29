"use client";
// ── Skills Section
import { useReveal } from "@/hooks/useReveal";
import { SKILLS } from "@/app/data";
import { useEffect, useRef, useState } from "react";

export default function Skills() {
  const { ref, visible } = useReveal();
  const [animated, setAnimated] = useState(false);

  useEffect(() => { if (visible) setTimeout(() => setAnimated(true), 200); }, [visible]);

  return (
    <section id="skills" style={{ padding: "120px 24px", background: "var(--bg-surface)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div ref={ref} style={{
          opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(28px)",
          transition: "all 0.8s cubic-bezier(0.16,1,0.3,1)",
        }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <p className="section-label" style={{ marginBottom: 12 }}>— Expertise</p>
            <h2 className="display-heading" style={{ fontSize: "clamp(2rem,4vw,3rem)", lineHeight: 1.1 }}>
              Skills &amp; <em style={{ color: "var(--accent)" }}>Capabilities</em>
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 20 }}>
            {SKILLS.map((skill, i) => (
              <div key={skill.name} className="glass" style={{
                padding: "24px 28px",
                transition: "all 0.3s",
                transitionDelay: `${i * 0.06}s`,
                opacity: visible ? 1 : 0,
                transform: visible ? "none" : "translateY(20px)",
                cursor: "default",
              }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(59,130,246,0.4)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 0 24px rgba(59,130,246,0.1)";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--border-glass)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "none";
                }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span style={{ fontSize: 22 }}>{skill.icon}</span>
                    <span style={{ fontWeight: 600, fontSize: 14 }}>{skill.name}</span>
                  </div>
                  <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12,
                    color: "var(--accent)", fontWeight: 500 }}>{skill.level}%</span>
                </div>
                {/* Track */}
                <div style={{ height: 3, background: "rgba(255,255,255,0.07)", borderRadius: 2 }}>
                  <div className="skill-fill" style={{
                    width: animated ? `${skill.level}%` : "0%",
                    transitionDelay: `${i * 0.08}s`,
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
