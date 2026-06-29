// "use client";
// // ── Projects Section
// import Image from "next/image";
// import { ExternalLink } from "lucide-react";
// import { useReveal } from "@/hooks/useReveal";
// import { PROJECTS } from "@/app/data";

// export default function Projects() {
//   const { ref, visible } = useReveal();

//   return (
//     <section id="projects" style={{ padding: "120px 24px" }}>
//       <div style={{ maxWidth: 1100, margin: "0 auto" }}>
//         <div style={{ textAlign: "center", marginBottom: 64 }}>
//           <p className="section-label" style={{ marginBottom: 12 }}>— Work</p>
//           <h2 className="display-heading" style={{ fontSize: "clamp(2rem,4vw,3rem)" }}>
//             Featured <em style={{ color: "var(--accent)" }}>Projects</em>
//           </h2>
//         </div>

//         <div ref={ref} style={{
//           display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 24,
//           opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(28px)",
//           transition: "all 0.8s cubic-bezier(0.16,1,0.3,1)",
//         }}>
//           {PROJECTS.map((p, i) => (
//             <div key={p.title} className="glass project-card" style={{
//               overflow: "hidden", cursor: "pointer",
//               transitionDelay: `${i * 0.08}s`, opacity: visible ? 1 : 0,
//               transform: visible ? "none" : "translateY(20px)",
//               transition: "all 0.3s, opacity 0.6s, transform 0.6s",
//             }}
//               onMouseEnter={e => {
//                 (e.currentTarget as HTMLElement).style.transform = "translateY(-6px)";
//                 (e.currentTarget as HTMLElement).style.boxShadow = "0 0 40px rgba(59,130,246,0.18)";
//                 (e.currentTarget as HTMLElement).style.borderColor = "rgba(59,130,246,0.4)";
//               }}
//               onMouseLeave={e => {
//                 (e.currentTarget as HTMLElement).style.transform = "none";
//                 (e.currentTarget as HTMLElement).style.boxShadow = "none";
//                 (e.currentTarget as HTMLElement).style.borderColor = "var(--border-glass)";
//               }}>

//               {/* Thumbnail */}
//               <div style={{ position: "relative", height: 200, overflow: "hidden" }}>
//                 <Image src={p.image || ""} alt={p.title} fill style={{ objectFit: "cover" }}
//                   onError={(e) => {
//                     const el = e.target as HTMLElement;
//                     el.style.display = "none";
//                     const parent = el.parentElement!;
//                     parent.style.background = `linear-gradient(135deg, hsl(${i * 60},40%,15%) 0%, var(--bg-surface) 100%)`;
//                     parent.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;color:rgba(59,130,246,0.3);font-size:48px;font-family:'Playfair Display',serif">${i + 1}</div>`;
//                   }} />
//                 {p.featured && (
//                   <div style={{
//                     position: "absolute", top: 14, right: 14,
//                     background: "var(--accent)", color: "#fff",
//                     fontSize: 10, padding: "4px 10px", borderRadius: 100, fontWeight: 600,
//                   }}>Featured</div>
//                 )}
//                 {/* Overlay */}
//                 <div className="project-overlay" style={{
//                   position: "absolute", inset: 0,
//                   background: "rgba(59,130,246,0.85)",
//                   display: "flex", alignItems: "center", justifyContent: "center",
//                 }}>
//                   <a href={p.link} target="_blank" rel="noreferrer"
//                     style={{ color: "#fff", display: "flex", alignItems: "center", gap: 8, fontWeight: 600, textDecoration: "none" }}>
//                     <ExternalLink size={18} /> View Project
//                   </a>
//                 </div>
//               </div>

//               {/* Info */}
//               <div style={{ padding: "20px 22px" }}>
//                 <h3 style={{ fontWeight: 700, fontSize: 17, marginBottom: 8 }}>{p.title}</h3>
//                 <p style={{ color: "var(--text-sub)", fontSize: 13, lineHeight: 1.6, marginBottom: 14 }}>{p.description}</p>
//                 <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
//                   {p.tools.map(t => (
//                     <span key={t} style={{
//                       padding: "4px 10px", borderRadius: 100,
//                       background: "var(--accent-dim)", border: "1px solid rgba(59,130,246,0.2)",
//                       color: "var(--accent-light)", fontSize: 11,
//                     }}>{t}</span>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
