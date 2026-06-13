"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

interface Props {
  onBack: () => void;
}

export default function QRCodeLogin({ onBack }: Props) {
  const [qrCodeUrl, setQrCodeUrl] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [timestamp, setTimestamp] = useState(Date.now());

  useEffect(() => {
    setIsLoading(true);
    const qrData = encodeURIComponent(
      `${window.location.origin}/signup?method=qr&ts=${timestamp}`
    );
    const url = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${qrData}&bgcolor=ffffff&color=000000`;

    const img = new window.Image();
    img.onload = () => {
      setQrCodeUrl(url);
      setIsLoading(false);
    };
    img.onerror = () => {
      setIsLoading(false);
    };
    img.src = url;
  }, [timestamp]);

  const handleRefresh = () => {
    setTimestamp(Date.now());
  };

  return (
    <div style={{ textAlign: "center", padding: "1.5rem 0" }}>
      <div
        style={{
          width: "15rem",
          height: "15rem",
          margin: "0 auto 1.5rem",
          background: "white",
          padding: "1.25rem",
          borderRadius: "1rem",
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {isLoading ? (
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              className="auth-spinner"
              style={{ width: "2rem", height: "2rem" }}
            />
          </div>
        ) : (
          <Image
            src={qrCodeUrl}
            alt="QR Code Signup"
            width={240}
            height={240}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
            }}
          />
        )}
      </div>


      <p
        style={{
          color: "var(--auth-muted)",
          fontSize: "0.875rem",
          marginBottom: "1.5rem",
          lineHeight: "1.6",
        }}
      >
        Scan this QR code with the Riz.Net mobile app to sign up instantly.
      </p>


      <div
        style={{
          background: "var(--auth-input-bg)",
          border: "1.5px solid var(--auth-input-border)",
          borderRadius: "0.75rem",
          padding: "1rem",
          marginBottom: "1.5rem",
          textAlign: "left",
        }}
      >
        <h3
          style={{
            color: "var(--auth-fg)",
            fontSize: "0.875rem",
            fontWeight: 600,
            marginBottom: "0.75rem",
          }}
        >
          How to sign up:
        </h3>
        <ol
          style={{
            listStyle: "none",
            padding: 0,
            margin: 0,
            display: "flex",
            flexDirection: "column",
            gap: "0.5rem",
          }}
        >
          {[
            "Open the Riz.Net app on your phone",
            "Tap the QR scanner icon",
            "Point your camera at the QR code above",
          ].map((text, index) => (
            <li
              key={index}
              style={{
                display: "flex",
                gap: "0.5rem",
                fontSize: "0.75rem",
                color: "var(--auth-muted)",
              }}
            >
              <span
                style={{
                  color: "var(--auth-primary)",
                  fontWeight: 700,
                  minWidth: "1.25rem",
                }}
              >
                {index + 1}.
              </span>
              <span>{text}</span>
            </li>
          ))}
        </ol>
      </div>

      <button
        onClick={handleRefresh}
        disabled={isLoading}
        style={{
          background: "transparent",
          border: "none",
          color: "var(--auth-primary)",
          fontSize: "0.875rem",
          fontWeight: 600,
          cursor: isLoading ? "not-allowed" : "pointer",
          padding: "0.5rem 1rem",
          marginBottom: "0.75rem",
          opacity: isLoading ? 0.5 : 1,
          transition: "all 0.2s ease",
          display: "inline-flex",
          alignItems: "center",
          gap: "0.5rem",
        }}
        onMouseEnter={(e) => {
          if (!isLoading) {
            e.currentTarget.style.color = "var(--auth-primary-hover)";
          }
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.color = "var(--auth-primary)";
        }}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{
            animation: isLoading ? "spin 1s linear infinite" : "none",
          }}
        >
          <path d="M21 2v6h-6M3 12a9 9 0 0 1 15-6.7L21 8M3 22v-6h6M21 12a9 9 0 0 1-15 6.7L3 16" />
        </svg>
        Refresh QR code
      </button>

      <div>
        <button onClick={onBack} className="auth-forgot">
          ← Back to signup form
        </button>
      </div>

      <style jsx>{`
        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}