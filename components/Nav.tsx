"use client";
// ── Navigation — fixed top bar with dark/light toggle
import { useState, useEffect } from "react";
import { Sun, Moon, Download, Menu, X } from "lucide-react";
import { PERSONAL } from "@/app/data";

const LINKS = [
  { label: "About",      href: "#about"      },
  { label: "Skills",     href: "#skills"     },
  { label: "Projects",   href: "#projects"   },
  { label: "Gallery",    href: "#gallery"    },
  { label: "Experience", href: "#experience" },
  { label: "Contact",    href: "#contact"    },
];

export default function Nav({ light, setLight }: { light: boolean; setLight: (v: boolean) => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <>
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: "0 24px",
        height: 64,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        background: scrolled ? (light ? "rgba(240,244,255,0.85)" : "rgba(8,12,20,0.85)") : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid var(--border-glass)" : "none",
        transition: "all 0.3s",
      }}>
        {/* Logo */}
        <a href="#hero" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
          <div style={{
            width: 34, height: 34, borderRadius: 10,
            background: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 16, color: "#fff",
          }}>M</div>
          <span style={{ fontWeight: 600, fontSize: 14, color: "var(--text-main)", letterSpacing: "0.02em" }}>
            {PERSONAL.nameShort}
          </span>
        </a>

        {/* Desktop links */}
        <div style={{ display: "flex", gap: 32, alignItems: "center" }} className="hidden-mobile">
          {LINKS.map(l => (
            <a key={l.href} href={l.href} className="nav-link">{l.label}</a>
          ))}
        </div>

        {/* Actions */}
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <button onClick={() => setLight(!light)} title="Toggle theme"
            style={{ background: "var(--bg-card)", border: "1px solid var(--border-glass)",
              borderRadius: 8, padding: "6px 10px", cursor: "pointer", color: "var(--text-sub)",
              display: "flex", alignItems: "center" }}>
            {light ? <Moon size={15} /> : <Sun size={15} />}
          </button>
          <a href={PERSONAL.cvLink} download
            className="btn-primary hidden-mobile"
            style={{ padding: "9px 20px", fontSize: 13 }}>
            <Download size={14} /> CV
          </a>
          {/* Hamburger */}
          <button onClick={() => setOpen(!open)} className="show-mobile"
            style={{ background: "none", border: "none", color: "var(--text-main)", cursor: "pointer" }}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      {open && (
        <div style={{
          position: "fixed", top: 64, left: 0, right: 0, zIndex: 99,
          background: light ? "rgba(240,244,255,0.97)" : "rgba(8,12,20,0.97)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid var(--border-glass)",
          padding: "16px 24px 24px",
          display: "flex", flexDirection: "column", gap: 20,
        }}>
          {LINKS.map(l => (
            <a key={l.href} href={l.href} className="nav-link"
              style={{ fontSize: 16, padding: "6px 0" }}
              onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a href={PERSONAL.cvLink} download className="btn-primary" style={{ width: "fit-content" }}>
            <Download size={14} /> Download CV
          </a>
        </div>
      )}

      <style>{`
        .hidden-mobile { display: flex; }
        .show-mobile   { display: none; }
        @media(max-width: 700px) {
          .hidden-mobile { display: none !important; }
          .show-mobile   { display: flex !important; }
        }
      `}</style>
    </>
  );
}
