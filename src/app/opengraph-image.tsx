import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#FFFFFF",
          color: "#1A1A1A",
          fontFamily: "sans-serif",
          border: "1px solid rgba(0,0,0,0.08)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "12px",
                background: "#C3E046",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#111111"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
                <path d="M21 3v5h-5" />
              </svg>
            </div>
            <span style={{ fontSize: "28px", fontWeight: 700, letterSpacing: "-0.02em" }}>
              Tab Revolver
            </span>
          </div>
          <div
            style={{
              padding: "10px 20px",
              borderRadius: "999px",
              background: "#F5F5F4",
              fontSize: "20px",
              fontWeight: 600,
              color: "#444444",
            }}
          >
            Chrome & Edge Extension
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              maxWidth: "960px",
            }}
          >
            Revolve tabs & dashboards on autopilot.
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#525252",
              lineHeight: 1.4,
              maxWidth: "820px",
            }}
          >
            Auto-rotate browser tabs at custom speeds, refresh stale pages, and power office TVs hands-free.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "24px",
            fontSize: "22px",
            fontWeight: 600,
            color: "#1A1A1A",
          }}
        >
          <span
            style={{
              background: "#C3E046",
              padding: "10px 22px",
              borderRadius: "999px",
            }}
          >
            4.5 / 5 on Chrome Web Store
          </span>
          <span style={{ color: "#525252" }}>9,000+ Active Users</span>
          <span style={{ color: "#525252" }}>•</span>
          <span style={{ color: "#525252" }}>tabrevolver.com</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
