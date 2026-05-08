"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function NotFound() {
  const [locale, setLocale] = useState("en");

  useEffect(() => {
    const pathLocale = window.location.pathname.split("/")[1];
    const validLocales = ["en", "es", "fr", "de", "it", "pt", "zh", "ja", "ko", "ar"];
    if (validLocales.includes(pathLocale)) setLocale(pathLocale);
  }, []);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "system-ui, -apple-system, sans-serif",
          background: "#fbf9f4",
          color: "#181349",
        }}
      >
        <div style={{ textAlign: "center", padding: "2rem" }}>
          <p
            style={{
              fontSize: "5rem",
              fontWeight: 800,
              margin: 0,
              background: "linear-gradient(135deg, #7c6dff, #181349, #d4af37)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            404
          </p>
          <h1 style={{ marginTop: "1rem", fontSize: "1.5rem" }}>Page not found</h1>
          <p style={{ color: "#666", marginTop: ".5rem", marginBottom: "2rem" }}>
            The page you&apos;re looking for doesn&apos;t exist.
          </p>
          <Link
            href={`/${locale}`}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: ".5rem",
              padding: ".75rem 1.75rem",
              borderRadius: 9999,
              background: "#181349",
              color: "white",
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            ← Go home
          </Link>
        </div>
      </body>
    </html>
  );
}
