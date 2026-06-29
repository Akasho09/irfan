"use client";
// ── Contact Section
import { useState } from "react";
import { Mail, Phone, Send, CheckCircle } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";
import { PERSONAL, SOCIAL } from "@/app/data";

export default function Contact() {
  const { ref, visible } = useReveal();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // ← Connect to your backend / Formspree / EmailJS here
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: "", email: "", message: "" });
  };

  const socialPaths: Record<string, string> = {
    instagram: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
    linkedin: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
    github: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
    twitter: "M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z",
    behance: "M22.5 6.84h-7.5V5.1h7.5zm-3.75 3.36c-3.03 0-5.25 2.22-5.25 5.25s2.22 5.25 5.25 5.25c2.22 0 4.02-1.32 4.8-3.27h-2.43c-.51.81-1.38 1.29-2.37 1.29-1.56 0-2.82-1.05-3.15-2.49h8.07c.06-.27.09-.57.09-.87 0-2.88-2.22-5.16-4.98-5.16zm-3 4.2c.33-1.29 1.44-2.22 3-2.22s2.67.93 3 2.22zM7.5 5.1C3.36 5.1 0 8.46 0 12.6s3.36 7.5 7.5 7.5c2.61 0 4.95-1.38 6.27-3.48H10.8C9.93 17.55 8.79 18.12 7.5 18.12c-3.03 0-5.52-2.25-5.52-5.52S4.47 7.08 7.5 7.08c1.29 0 2.43.57 3.3 1.44L9 10.32H13.5V5.1l-1.53 1.53C10.71 5.61 9.18 5.1 7.5 5.1z",
  };

  return (
    <section id="contact" style={{ padding: "120px 24px", background: "var(--bg-surface)" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <p className="section-label" style={{ marginBottom: 12 }}>— Get In Touch</p>
          <h2 className="display-heading" style={{ fontSize: "clamp(2rem,4vw,3rem)" }}>
            Let's <em style={{ color: "var(--accent)" }}>Connect</em>
          </h2>
          <p style={{ color: "var(--text-sub)", marginTop: 12, fontSize: 15 }}>
            Open to collaborations, freelance projects, and creative partnerships.
          </p>
        </div>

        <div ref={ref} style={{
          display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 40,
          opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(28px)",
          transition: "all 0.8s cubic-bezier(0.16,1,0.3,1)",
        }} className="contact-grid">

          {/* Left: info */}
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {[
              { icon: <Mail size={18}/>, label: "Email", value: PERSONAL.email, href: `mailto:${PERSONAL.email}` },
              { icon: <Phone size={18}/>, label: "Phone", value: PERSONAL.phone, href: `tel:${PERSONAL.phone}` },
            ].map(item => (
              <a key={item.label} href={item.href} className="glass" style={{
                padding: "20px 24px", display: "flex", gap: 16, alignItems: "center",
                textDecoration: "none", color: "var(--text-main)", transition: "all 0.2s",
              }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(59,130,246,0.4)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 0 20px rgba(59,130,246,0.1)";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--border-glass)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "none";
                }}>
                <div style={{ width: 42, height: 42, borderRadius: 12, background: "var(--accent-dim)",
                  display: "flex", alignItems: "center", justifyContent: "center", color: "var(--accent)", flexShrink: 0 }}>
                  {item.icon}
                </div>
                <div>
                  <p style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 3, letterSpacing: "0.1em" }}>
                    {item.label.toUpperCase()}
                  </p>
                  <p style={{ fontSize: 14, fontWeight: 500 }}>{item.value}</p>
                </div>
              </a>
            ))}

            {/* Social */}
            <div className="glass" style={{ padding: "20px 24px" }}>
              <p style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 14, letterSpacing: "0.1em" }}>
                SOCIALS
              </p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                {SOCIAL.map(s => (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer" title={s.label}
                    style={{ width: 40, height: 40, borderRadius: 10,
                      background: "var(--bg-card)", border: "1px solid var(--border-glass)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      color: "var(--text-sub)", transition: "all 0.2s", textDecoration: "none" }}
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
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                      <path d={socialPaths[s.icon] || ""} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: form */}
          <form onSubmit={handleSubmit} className="glass" style={{ padding: "32px 28px", display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }} className="form-row">
              <div>
                <label style={{ fontSize: 11, color: "var(--text-muted)", display: "block", marginBottom: 6, letterSpacing: "0.1em" }}>NAME</label>
                <input className="form-field" placeholder="Your name" value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
              </div>
              <div>
                <label style={{ fontSize: 11, color: "var(--text-muted)", display: "block", marginBottom: 6, letterSpacing: "0.1em" }}>EMAIL</label>
                <input className="form-field" type="email" placeholder="your@email.com" value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required />
              </div>
            </div>
            <div>
              <label style={{ fontSize: 11, color: "var(--text-muted)", display: "block", marginBottom: 6, letterSpacing: "0.1em" }}>MESSAGE</label>
              <textarea className="form-field" rows={5} placeholder="Tell me about your project…" value={form.message}
                onChange={e => setForm(f => ({ ...f, message: e.target.value }))} required
                style={{ resize: "vertical" }} />
            </div>
            <button type="submit" className="btn-primary" style={{ alignSelf: "flex-start", gap: 8 }}>
              {sent ? <><CheckCircle size={16}/> Sent!</> : <><Send size={16}/> Send Message</>}
            </button>
          </form>
        </div>
      </div>

      <style>{`@media(max-width:768px){.contact-grid{grid-template-columns:1fr !important}.form-row{grid-template-columns:1fr !important}}`}</style>
    </section>
  );
}
