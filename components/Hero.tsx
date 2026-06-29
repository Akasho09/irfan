"use client";
// ── Hero Section
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowDown, Sparkles } from "lucide-react";
import { PERSONAL, SOCIAL } from "@/app/data";

const TYPED_WORDS = [
  "Creative Designer",
  "AI Enthusiast",
  "Visual Storyteller",
  "Digital Creator",
  "Brand Architect",
];

function useSocialIcon(icon: string) {
  const icons: Record<string, string> = {
    instagram: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
    linkedin: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
    github: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
    twitter: "M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z",
    behance: "M22.5 6.84h-7.5V5.1h7.5zm-3.75 3.36c-3.03 0-5.25 2.22-5.25 5.25s2.22 5.25 5.25 5.25c2.22 0 4.02-1.32 4.8-3.27h-2.43c-.51.81-1.38 1.29-2.37 1.29-1.56 0-2.82-1.05-3.15-2.49h8.07c.06-.27.09-.57.09-.87 0-2.88-2.22-5.16-4.98-5.16zm-3 4.2c.33-1.29 1.44-2.22 3-2.22s2.67.93 3 2.22zM7.5 5.1C3.36 5.1 0 8.46 0 12.6s3.36 7.5 7.5 7.5c2.61 0 4.95-1.38 6.27-3.48H10.8C9.93 17.55 8.79 18.12 7.5 18.12c-3.03 0-5.52-2.25-5.52-5.52S4.47 7.08 7.5 7.08c1.29 0 2.43.57 3.3 1.44L9 10.32H13.5V5.1l-1.53 1.53C10.71 5.61 9.18 5.1 7.5 5.1z",
  };
  return icons[icon] || "";
}

export default function Hero() {
  const [wordIdx, setWordIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [visible, setVisible] = useState(false);

  // Typewriter
  useEffect(() => {
    const word = TYPED_WORDS[wordIdx];
    if (!deleting && displayed.length < word.length) {
      const t = setTimeout(() => setDisplayed(word.slice(0, displayed.length + 1)), 80);
      return () => clearTimeout(t);
    }
    if (!deleting && displayed.length === word.length) {
      const t = setTimeout(() => setDeleting(true), 1800);
      return () => clearTimeout(t);
    }
    if (deleting && displayed.length > 0) {
      const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 45);
      return () => clearTimeout(t);
    }
    if (deleting && displayed.length === 0) {
      setDeleting(false);
      setWordIdx((i) => (i + 1) % TYPED_WORDS.length);
    }
  }, [displayed, deleting, wordIdx]);

  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);

  const d = useSocialIcon; // shorthand

  return (
    <section id="hero" style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      padding: "100px 24px 60px", position: "relative", overflow: "hidden",
    }}>
      {/* Background rings */}
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
        {[400, 600, 800].map((s, i) => (
          <div key={i} style={{
            position: "absolute", width: s, height: s,
            border: "1px solid rgba(59,130,246,0.07)",
            borderRadius: "50%",
            animation: `float ${6 + i * 2}s ease-in-out infinite`,
            animationDelay: `${i * 0.8}s`,
          }} />
        ))}
      </div>

      <div style={{
        display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center",
        maxWidth: 1100, width: "100%", position: "relative", zIndex: 2,
      }} className="hero-grid">

        {/* Left: text */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24,
          opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(30px)",
          transition: "all 0.8s cubic-bezier(0.16,1,0.3,1)" }}>

          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#22c55e",
              boxShadow: "0 0 8px #22c55e", animation: "pulse 2s ease infinite" }} />
            <span className="section-label">{PERSONAL.availability}</span>
          </div>

          <div>
            <h1 style={{ fontSize: "clamp(2.2rem,5vw,3.8rem)", fontWeight: 700,
              lineHeight: 1.08, letterSpacing: "-0.03em", color: "var(--text-main)", marginBottom: 6 }}>
              {PERSONAL.name}
            </h1>
            <div style={{ height: 50, display: "flex", alignItems: "center", gap: 4 }}>
              <span className="display-heading glow-text"
                style={{ fontSize: "clamp(1.2rem,3vw,2rem)", color: "var(--accent)", fontStyle: "italic" }}>
                {displayed}
              </span>
              <span style={{ width: 2, height: "1.2em", background: "var(--accent)", display: "inline-block",
                animation: "blink 1s step-end infinite" }} />
            </div>
          </div>

          <p style={{ color: "var(--text-sub)", lineHeight: 1.7, fontSize: 15, maxWidth: 460 }}>
            {PERSONAL.taglineSub}
          </p>

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <a href="#projects" className="btn-primary">
              <Sparkles size={15} /> View Portfolio
            </a>
            <a href="#contact" className="btn-outline">Contact Me</a>
          </div>

          {/* Social row */}
          <div style={{ display: "flex", gap: 16, marginTop: 8 }}>
            {SOCIAL.map(s => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer"
                title={s.label}
                style={{ width: 38, height: 38, borderRadius: 10,
                  background: "var(--bg-card)", border: "1px solid var(--border-glass)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  transition: "all 0.2s", color: "var(--text-sub)" }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--accent)";
                  (e.currentTarget as HTMLElement).style.color = "var(--accent)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 0 14px var(--accent-glow)";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--border-glass)";
                  (e.currentTarget as HTMLElement).style.color = "var(--text-sub)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "none";
                }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d={d(s.icon)} />
                </svg>
              </a>
            ))}
          </div>
        </div>

        {/* Right: avatar */}
        <div style={{
          display: "flex", justifyContent: "center", alignItems: "center",
          opacity: visible ? 1 : 0, transform: visible ? "none" : "translateX(30px)",
          transition: "all 0.8s 0.2s cubic-bezier(0.16,1,0.3,1)",
        }}>
          <div className="floating" style={{ position: "relative" }}>
            {/* Outer glow ring */}
            <div style={{
              position: "absolute", inset: -20, borderRadius: "50%",
              background: "radial-gradient(circle, rgba(59,130,246,0.2) 0%, transparent 70%)",
            }} />
            {/* Avatar frame */}
            <div style={{
              width: "clamp(240px,35vw,380px)", height: "clamp(300px,42vw,460px)",
              borderRadius: 32,
              border: "2px solid rgba(59,130,246,0.3)",
              overflow: "hidden", position: "relative",
              boxShadow: "0 0 60px rgba(59,130,246,0.2), 0 40px 80px rgba(0,0,0,0.4)",
            }} className="glow">
              <Image
                src={PERSONAL.avatar}
                alt={PERSONAL.name}
                fill style={{ objectFit: "cover" }}
                onError={(e) => {
                  // Fallback placeholder
                  const parent = (e.target as HTMLElement).parentElement!;
                  (e.target as HTMLElement).style.display = "none";
                  parent.style.background = "linear-gradient(135deg,#1e3a5f 0%,#0d1220 100%)";
                  parent.innerHTML = `<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;gap:12px;color:rgba(59,130,246,0.6)"><div style="font-family:'Playfair Display',serif;font-size:72px;font-weight:700;color:rgba(59,130,246,0.4)">M</div><p style="font-size:12px;letter-spacing:0.2em;font-family:'JetBrains Mono',monospace">ADD PHOTO TO /public/avatar.jpg</p></div>`;
                }}
              />
              {/* Overlay gradient */}
              <div style={{
                position: "absolute", bottom: 0, left: 0, right: 0, height: "40%",
                background: "linear-gradient(to top, rgba(8,12,20,0.9), transparent)",
              }} />
              {/* Name badge */}
              <div style={{
                position: "absolute", bottom: 20, left: 20, right: 20,
                background: "rgba(8,12,20,0.7)",
                backdropFilter: "blur(12px)",
                borderRadius: 14, padding: "12px 16px",
                border: "1px solid rgba(255,255,255,0.1)",
              }}>
                <p style={{ fontWeight: 600, fontSize: 14, marginBottom: 2 }}>{PERSONAL.name}</p>
                <p style={{ color: "var(--accent)", fontSize: 11, fontFamily: "'JetBrains Mono',monospace" }}>
                  {PERSONAL.profession}
                </p>
              </div>
            </div>

            {/* Floating stat chips */}
            {[
              { label: "Projects Done", value: "25+", pos: { top: 20, left: -60 } },
              { label: "Clients",       value: "15+", pos: { bottom: 80, right: -60 } },
            ].map(chip => (
              <div key={chip.label} className="glass" style={{
                position: "absolute", ...chip.pos,
                padding: "10px 16px", display: "flex", flexDirection: "column", gap: 2,
                minWidth: 90,
              }}>
                <span style={{ fontSize: 20, fontWeight: 700, color: "var(--accent)" }}>{chip.value}</span>
                <span style={{ fontSize: 10, color: "var(--text-muted)", letterSpacing: "0.1em" }}>{chip.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a href="#about" style={{
        position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)",
        display: "flex", flexDirection: "column", alignItems: "center", gap: 6,
        color: "var(--text-muted)", textDecoration: "none", fontSize: 11, letterSpacing: "0.15em",
        animation: "float 2.5s ease-in-out infinite",
      }}>
        <span className="section-label">scroll</span>
        <ArrowDown size={14} />
      </a>

      <style>{`
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.6;transform:scale(1.3)} }
        @media(max-width:768px){.hero-grid{grid-template-columns:1fr !important;gap:40px !important;text-align:center}
        .hero-grid>div:last-child{order:-1;justify-content:center}}
      `}</style>
    </section>
  );
}
