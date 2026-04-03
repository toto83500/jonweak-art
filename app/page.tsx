"use client";

import { useState, useEffect } from "react";

const ALL_POSTERS = [
  { id: 1, title: "Iron Psalm", series: "Psalm" },
  { id: 2, title: "Honk If U ♥ Glock", series: "Honk" },
  { id: 3, title: "Glock Is My BFF", series: "BFF" },
  { id: 4, title: "Forever 01", series: "Forever" },
  { id: 5, title: "Let's Go 01", series: "Let's Go" },
  { id: 6, title: "Sea, Sex & Gun 01", series: "Sea, Sex & Gun" },
  { id: 7, title: "Gun & The City 01", series: "Gun & The City" },
  { id: 8, title: "We Trust 01", series: "We Trust" },
];

const ADS = [
  "/jonweak-fragrance.png",
  "/jonweak-memories.png",
];

function shuffle(arr: typeof ALL_POSTERS) {
  return [...arr].sort(() => Math.random() - 0.5);
}

export default function Home() {
  const series = ["Forever", "Let's Go", "Sea, Sex & Gun", "Gun & The City", "Psalm", "We Trust", "BFF", "Honk"];
  const [visible, setVisible] = useState(ALL_POSTERS.slice(0, 4));
  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const [currentAd, setCurrentAd] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      if (!activeFilter) {
        setVisible(shuffle(ALL_POSTERS).slice(0, 4));
      }
    }, 4000);
    return () => clearInterval(interval);
  }, [activeFilter]);

  useEffect(() => {
    const adInterval = setInterval(() => {
      setCurrentAd((prev) => (prev + 1) % ADS.length);
    }, 5000);
    return () => clearInterval(adInterval);
  }, []);

  const handleFilter = (s: string) => {
    if (activeFilter === s) {
      setActiveFilter(null);
      setVisible(shuffle(ALL_POSTERS).slice(0, 4));
    } else {
      setActiveFilter(s);
      setVisible(ALL_POSTERS.filter((p) => p.series === s));
    }
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#1a1f1a",
        color: "#c8d4c0",
        padding: "2rem",
        fontFamily: "ui-sans-serif, system-ui, sans-serif",
      }}
    >
      <header
        style={{
          textAlign: "center",
          marginBottom: "1.5rem",
          borderBottom: "1px solid #3a5a3a",
          paddingBottom: "1rem",
        }}
      >
        <h1
          style={{
            fontSize: "clamp(3rem, 8vw, 5rem)",
            fontWeight: 900,
            fontStyle: "italic",
            textTransform: "uppercase",
            letterSpacing: "-0.04em",
            color: "#c8d4c0",
            lineHeight: 1,
          }}
        >
          Jon Weak
        </h1>
        <p
          style={{
            fontSize: "1.1rem",
            fontWeight: 900,
            fontStyle: "italic",
            textTransform: "uppercase",
            letterSpacing: "0.25em",
            color: "#7ab648",
            marginTop: "0.4rem",
          }}
        >
          ◆ Tactical Art ◆
        </p>
      </header>

      <div
        style={{
          width: "100%",
          maxWidth: "728px",
          margin: "0 auto 2rem",
          overflow: "hidden",
        }}
      >
        <img
          src={ADS[currentAd]}
          alt="JW Ad"
          style={{ width: "100%", height: "auto", display: "block" }}
        />
      </div>

      <section style={{ maxWidth: "1024px", margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "0.5rem",
            borderTop: "1px solid #2a3a2a",
            paddingTop: "0.75rem",
            marginBottom: "1.5rem",
          }}
        >
          <span style={{ fontSize: "0.65rem", color: "#5a7a52", textTransform: "uppercase", fontWeight: 700, letterSpacing: "0.1em" }}>
            Séries :
          </span>

          {series.map((s) => (
            <button
              key={s}
              onClick={() => handleFilter(s)}
              style={{
                padding: "5px 14px",
                background: activeFilter === s ? "#7ab648" : "#111a11",
                border: "1px solid #3a5a3a",
                color: activeFilter === s ? "#111" : "#7ab648",
                fontSize: "0.7rem",
                fontWeight: 700,
                textTransform: "uppercase",
                fontStyle: "italic",
                letterSpacing: "0.05em",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                if (activeFilter !== s) {
                  (e.currentTarget as HTMLButtonElement).style.background = "#7ab648";
                  (e.currentTarget as HTMLButtonElement).style.color = "#111";
                }
              }}
              onMouseLeave={(e) => {
                if (activeFilter !== s) {
                  (e.currentTarget as HTMLButtonElement).style.background = "#111a11";
                  (e.currentTarget as HTMLButtonElement).style.color = "#7ab648";
                }
              }}
            >
              {s}
            </button>
          ))}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "0.75rem",
          }}
        >
          {visible.map((poster) => (
            <div
              key={poster.id}
              style={{
                aspectRatio: "3/4",
                background: "#111a11",
                border: "1px solid #2a3a2a",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "9px",
                color: "#3a5a3a",
                textTransform: "uppercase",
                letterSpacing: "0.15em",
                fontFamily: "monospace",
                position: "relative",
                cursor: "pointer",
                gap: "0.5rem",
              }}
            >
              <span style={{ position: "absolute", top: 4, left: 4, width: 8, height: 8, borderTop: "1px solid #4a7a3a", borderLeft: "1px solid #4a7a3a" }} />
              <span style={{ position: "absolute", top: 4, right: 4, width: 8, height: 8, borderTop: "1px solid #4a7a3a", borderRight: "1px solid #4a7a3a" }} />
              <span style={{ position: "absolute", bottom: 4, left: 4, width: 8, height: 8, borderBottom: "1px solid #4a7a3a", borderLeft: "1px solid #4a7a3a" }} />
              <span style={{ position: "absolute", bottom: 4, right: 4, width: 8, height: 8, borderBottom: "1px solid #4a7a3a", borderRight: "1px solid #4a7a3a" }} />
              <span style={{ color: "#5a7a52", fontSize: "8px" }}>{poster.series}</span>
              <span>{poster.title}</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}