// app/tracking/page.tsx
"use client";

import type React from "react";
import { useState } from "react";

export default function TrackingPage() {
  const [trackingId, setTrackingId] = useState("");
  const [trackingData, setTrackingData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    setTrackingData(null);

    try {
      if (!trackingId || trackingId.length < 6) {
        throw new Error("Invalid tracking ID. Must be at least 6 characters.");
      }

      const response = await fetch(`/api/services?id=${encodeURIComponent(trackingId)}`);
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Service record not found");
      }

      const service = result.service;

      const statusMap: Record<string, string> = {
        received: "Received",
        checking: "Diagnosing",
        repair: "In Progress",
        done: "Completed",
      };

      setTrackingData({
        id: service.id,
        status: statusMap[service.status] || service.status,
        device: service.device,
        issue: service.issue,
        name: service.name,
        contact: service.contact,
        notes: service.notes,
        createdAt: service.created_at,
        updatedAt: service.updated_at,
      });
    } catch (err: any) {
      setError(err.message || "Failed to track your service. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <main className="container" style={{ maxWidth: "800px", margin: "3rem auto", padding: "0 1.5rem" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: "bold", textAlign: "center", marginBottom: "1rem" }}>
          Track Your Service Status
        </h1>
        <p style={{ textAlign: "center", color: "var(--muted-foreground)", marginBottom: "2rem" }}>
          Enter the service ID you received via WhatsApp to view real-time repair status.
        </p>

        <form
          onSubmit={handleTrack}
          style={{
            background: "var(--card-bg)",
            padding: "2rem",
            borderRadius: "12px",
            border: "1px solid var(--border)",
            marginBottom: "2rem",
          }}
        >
          <div style={{ marginBottom: "1rem" }}>
            <label htmlFor="trackingId" style={{ display: "block", marginBottom: "0.5rem", fontWeight: 600 }}>
              Tracking ID:
            </label>
            <input
              type="text"
              id="trackingId"
              value={trackingId}
              onChange={(e) => setTrackingId(e.target.value)}
              placeholder="Example: RIZ20250115001"
              style={{
                width: "100%",
                padding: "0.75rem",
                borderRadius: "8px",
                border: "1px solid var(--border)",
                background: "var(--input)",
                fontSize: "1rem",
              }}
              required
            />
          </div>

          {error && (
            <div
              style={{
                background: "#fee",
                color: "#c00",
                padding: "0.75rem",
                borderRadius: "8px",
                marginBottom: "1rem",
                border: "1px solid #fcc",
              }}
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "0.75rem",
              background: "var(--primary)",
              color: "white",
              border: "none",
              borderRadius: "8px",
              fontWeight: 600,
              cursor: "pointer",
              fontSize: "1rem",
            }}
          >
            {loading ? "Tracking..." : "Track Now"}
          </button>
        </form>

        {trackingData && (
          <div
            style={{
              background: "var(--card-bg)",
              padding: "2rem",
              borderRadius: "12px",
              border: "1px solid var(--border)",
            }}
          >
            <div style={{ borderBottom: "1px solid var(--border)", paddingBottom: "1rem", marginBottom: "1rem" }}>
              <h2 style={{ fontSize: "1.5rem", fontWeight: "bold", marginBottom: "0.5rem" }}>
                Status: <span style={{ color: "#10b981" }}>{trackingData.status}</span>
              </h2>
              <p style={{ color: "var(--muted-foreground)" }}>ID: {trackingData.id}</p>
            </div>

            <div style={{ marginBottom: "1.5rem" }}>
              <p>
                <strong>Name:</strong> {trackingData.name}
              </p>
              <p>
                <strong>Contact:</strong> {trackingData.contact}
              </p>
              <p>
                <strong>Device:</strong> {trackingData.device}
              </p>
              <p>
                <strong>Issue:</strong> {trackingData.issue}
              </p>
              {trackingData.notes && (
                <p>
                  <strong>Notes:</strong> {trackingData.notes}
                </p>
              )}
              <p>
                <strong>Submitted:</strong>{" "}
                {new Date(trackingData.createdAt).toLocaleDateString("en-US", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>

            <div
              style={{
                marginTop: "2rem",
                padding: "1rem",
                background: "var(--accent)/10",
                borderRadius: "8px",
                textAlign: "center",
              }}
            >
              <p style={{ marginBottom: "0.5rem" }}>Questions about your service?</p>
              <a
                href="https://wa.me/6282257660240"
                target="_blank"
                rel="noopener noreferrer nofollow"
                style={{ color: "var(--accent)", fontWeight: 600, textDecoration: "underline" }}
              >
              Chat Technician on WhatsApp
              </a>
            </div>
          </div>
        )}
      </main>
    </>
  );
}