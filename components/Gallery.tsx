"use client";

import Image from "next/image";
import { useState } from "react";
import { useReveal } from "@/hooks/useReveal";
import { GALLERY } from "@/app/data";

export default function Gallery() {
  const { ref, visible } = useReveal();
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});

  const hues = [220, 260, 200, 240, 210, 250];

  return (
    <section
      id="gallery"
      style={{
        padding: "120px 24px",
        background: "var(--bg-surface)",
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <p className="section-label" style={{ marginBottom: 12 }}>
            — Visual Work
          </p>

          <h2
            className="display-heading"
            style={{ fontSize: "clamp(2rem,4vw,3rem)" }}
          >
            Creative <em style={{ color: "var(--accent)" }}>Gallery</em>
          </h2>
        </div>

        <div
          ref={ref}
          className="gallery-cols"
          style={{
            columns: 3,
            columnGap: 16,
            opacity: visible ? 1 : 0,
            transition: "opacity .8s",
          }}
        >
          {GALLERY.map((item, i) => (
            <div
              key={i}
              className="gallery-item"
              style={{
                breakInside: "avoid",
                marginBottom: 16,
                borderRadius: 16,
                overflow: "hidden",
                border: "1px solid var(--border-glass)",
                cursor: "pointer",
              }}
            >
              <div
                style={{
                  position: "relative",
                  height: i % 3 === 0 ? 280 : 200,
                  overflow: "hidden",
                }}
              >
                {!failedImages[i] ? (
                  <Image
                    src={item.src}
                    alt={item.caption}
                    fill
                    style={{ objectFit: "cover" }}
                    onError={() =>
                      setFailedImages((prev) => ({
                        ...prev,
                        [i]: true,
                      }))
                    }
                  />
                ) : (
                  <div
                    style={{
                      width: "100%",
                      height: "100%",
                      background: `linear-gradient(135deg,
                        hsl(${hues[i % hues.length]},50%,12%) 0%,
                        hsl(${hues[(i + 1) % hues.length]},35%,8%) 100%)`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      padding: 20,
                      textAlign: "center",
                    }}
                  >
                    <span
                      style={{
                        color: "rgba(255,255,255,.75)",
                        fontFamily: "Playfair Display, serif",
                        fontSize: 24,
                        fontStyle: "italic",
                      }}
                    >
                      {item.caption}
                    </span>
                  </div>
                )}

                {/* Overlay */}
                <div
                  className="gallery-hover-overlay"
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(to top,rgba(0,0,0,.8),transparent)",
                    display: "flex",
                    alignItems: "flex-end",
                    padding: 16,
                    opacity: 0,
                    transition: ".3s",
                  }}
                >
                  <span
                    style={{
                      color: "#fff",
                      fontSize: 13,
                      fontWeight: 500,
                    }}
                  >
                    {item.caption}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .gallery-item:hover .gallery-hover-overlay {
          opacity: 1;
        }

        @media (max-width: 768px) {
          .gallery-cols {
            columns: 2 !important;
          }
        }

        @media (max-width: 480px) {
          .gallery-cols {
            columns: 1 !important;
          }
        }
      `}</style>
    </section>
  );
}