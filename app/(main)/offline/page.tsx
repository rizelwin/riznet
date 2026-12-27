import React from "react"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Offline — Riz.Net",
  robots: {
    index: false,
    follow: false,
  },
}

export default function OfflinePage(): JSX.Element {
  const containerStyle: React.CSSProperties = {
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
    textAlign: "center",
    padding: "3rem",
    background: "#f5f7fa",
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  }

  const boxStyle: React.CSSProperties = {
    maxWidth: 720,
    width: "100%",
    padding: "2rem",
    borderRadius: 12,
    background: "white",
    boxShadow: "0 8px 30px rgba(16,24,40,0.06)",
    textAlign: "center",
  }

  const iconStyle: React.CSSProperties = {
    fontSize: "3rem",
    marginBottom: "1rem",
    color: "#1e88e5",
  }

  const headingStyle: React.CSSProperties = {
    color: "#1565c0",
    margin: "0.25rem 0 0.75rem",
  }

  const textStyle: React.CSSProperties = {
    color: "#555",
    maxWidth: 500,
    margin: "0.75rem auto",
    lineHeight: 1.6,
  }

  const backStyle: React.CSSProperties = {
    display: "inline-block",
    marginTop: "1.5rem",
    padding: "0.5rem 1.5rem",
    background: "#1e88e5",
    color: "white",
    textDecoration: "none",
    borderRadius: 8,
  }

  return (
    <main style={containerStyle} aria-labelledby="offline-title" role="status">
      <div style={boxStyle}>
        <div style={iconStyle} aria-hidden>

        </div>
        <h1 id="offline-title" style={headingStyle}>
          Koneksi Terputus
        </h1>
        <p style={textStyle}>Anda sedang offline. Beberapa konten mungkin tidak bisa dimuat.</p>
        <p style={textStyle}>Konten yang pernah dibuka tetap bisa diakses berkat cache lokal.</p>
        <Link href="/" style={backStyle} aria-label="Kembali ke Beranda">
          ← Kembali ke Beranda
        </Link>
      </div>
    </main>
  )
}