// ── Footer
import { PERSONAL } from "@/app/data";

export default function Footer() {
  return (
    <footer style={{
      padding: "32px 24px",
      borderTop: "1px solid var(--border-glass)",
      display: "flex", justifyContent: "space-between", alignItems: "center",
      flexWrap: "wrap", gap: 16, maxWidth: 1100, margin: "0 auto",
    }}>
      <p style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12, color: "var(--text-muted)" }}>
        © {new Date().getFullYear()} {PERSONAL.name}. All rights reserved.
      </p>
      <p style={{ fontSize: 12, color: "var(--text-muted)" }}>
        Built with <span style={{ color: "var(--accent)" }}>♥</span> using Next.js
      </p>
    </footer>
  );
}
