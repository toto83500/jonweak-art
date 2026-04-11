"use client";

import { useState } from "react";

export default function Fragrance() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (email) setSubmitted(true);
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#080c0e",
        color: "#c8d4c0",
        fontFamily: "ui-sans-serif, system-ui, sans-serif",
      }}
    >
      {/* NAV */}
      <nav style={{ padding: "1.5rem 2rem", borderBottom: "1px solid #1a2a1a" }}>
        <a href="/" style={{ color: "#7ab648", textDecoration: "none", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase" }}>
          ← Jon Weak
        </a>
      </nav>

      {/* HERO */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "4rem 2rem 2rem" }}>
        
        {/* IMAGE */}
        <div style={{ position: "relative", marginBottom: "3rem" }}>
          <img
            src="/thefragrance.png"
            alt="JW The Fragrance"
            style={{ width: "280px", height: "auto", display: "block" }}
          />
        </div>

        {/* TITLE */}
        <p style={{ fontSize: "0.7rem", letterSpacing: "0.4em", color: "#5a7a52", textTransform: "uppercase", marginBottom: "0.5rem" }}>
          Jon Weak
        </p>
        <h1 style={{ fontSize: "2.5rem", fontWeight: 900, fontStyle: "italic", textTransform: "uppercase", letterSpacing: "-0.02em", color: "#c8d4c0", marginBottom: "0.5rem", textAlign: "center" }}>
          The Fragrance
        </h1>
        <p style={{ fontSize: "0.75rem", letterSpacing: "0.3em", color: "#5a7a52", textTransform: "uppercase", marginBottom: "2rem" }}>
          The perfume which smells nothing
        </p>

        {/* TAGLINE */}
        <p style={{ fontSize: "1rem", fontStyle: "italic", color: "#8a9a82", marginBottom: "3rem", textAlign: "center", maxWidth: "400px", lineHeight: 1.8 }}>
          "At $120, the only fragrance engineered to keep you undetected.<br/>
          Because sometimes, your life depends on it."
        </p>

        {/* PRICE */}
        <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.5rem" }}>
          <span style={{ fontSize: "1.5rem", color: "#3a5a3a", textDecoration: "line-through", fontWeight: 300 }}>$120.00</span>
          <span style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.2em", color: "#8b0000", textTransform: "uppercase", border: "1px solid #8b0000", padding: "4px 12px" }}>
            Out of Stock
          </span>
        </div>

        {/* DIVIDER */}
        <div style={{ width: "60px", height: "1px", background: "#2a3a2a", margin: "1rem 0 2rem" }} />

        {/* NOTIFY FORM */}
        {!submitted ? (
          <div style={{ textAlign: "center", maxWidth: "400px", width: "100%" }}>
            <p style={{ fontSize: "0.7rem", letterSpacing: "0.2em", color: "#5a7a52", textTransform: "uppercase", marginBottom: "1rem" }}>
              Notify me when back in stock
            </p>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  flex: 1,
                  padding: "10px 14px",
                  background: "#0d1410",
                  border: "1px solid #2a3a2a",
                  color: "#c8d4c0",
                  fontSize: "0.8rem",
                  outline: "none",
                  fontFamily: "ui-sans-serif, system-ui, sans-serif",
                }}
              />
              <button
                onClick={handleSubmit}
                style={{
                  padding: "10px 20px",
                  background: "#7ab648",
                  border: "none",
                  color: "#111",
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  cursor: "pointer",
                }}
              >
                Alert Me
              </button>
            </div>
          </div>
        ) : (
          <div style={{ textAlign: "center", padding: "1rem 2rem", border: "1px solid #2a3a2a" }}>
            <p style={{ fontSize: "0.7rem", letterSpacing: "0.2em", color: "#7ab648", textTransform: "uppercase" }}>
              ✓ You will be notified when The Fragrance returns.
            </p>
            <p style={{ fontSize: "0.65rem", color: "#5a7a52", marginTop: "0.5rem" }}>
              Stay undetectable.
            </p>
          </div>
        )}

        {/* DETAILS */}
        <div style={{ marginTop: "4rem", borderTop: "1px solid #1a2a1a", paddingTop: "2rem", maxWidth: "400px", width: "100%", textAlign: "center" }}>
          <p style={{ fontSize: "0.65rem", color: "#3a4a3a", letterSpacing: "0.15em", textTransform: "uppercase", lineHeight: 2 }}>
            100ml · Eau de Néant · Jon Weak Industries<br/>
            Scentless · Traceless · Tactical
          </p>
        </div>

      </div>
    </main>
  );
}