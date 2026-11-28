import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

const rays = Array.from({ length: 8 }, (_, i) => i * 45);

export function renderOg({ eyebrow, title }: { eyebrow: string; title: string }) {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        background: "#1B1A16",
        backgroundImage:
          "radial-gradient(circle at 88% 30%, rgba(244,206,56,0.38), rgba(27,26,22,0) 46%)",
        color: "#F6F5F1",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <svg width="64" height="64" viewBox="0 0 64 64">
          <g transform="translate(32 32)" fill="#F3EEE4">
            {rays.map((angle) => (
              <rect
                key={angle}
                x="-2.15"
                y="-26.5"
                width="4.3"
                height="10.4"
                rx="2.15"
                transform={`rotate(${angle})`}
              />
            ))}
          </g>
          <polygon
            fill="#E8A317"
            points="32,22.2 40.5,27.1 40.5,36.9 32,41.8 23.5,36.9 23.5,27.1"
          />
        </svg>
        <span style={{ fontSize: 40, fontWeight: 800, letterSpacing: -1 }}>Helioforge</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: 940 }}>
        <span
          style={{
            color: "#F4CE38",
            fontSize: 26,
            fontWeight: 700,
            letterSpacing: 4,
            textTransform: "uppercase",
          }}
        >
          {eyebrow}
        </span>
        <span style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.06, letterSpacing: -2 }}>
          {title}
        </span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 26 }}>
        <span
          style={{
            background: "#F4CE38",
            color: "#22211C",
            padding: "10px 22px",
            borderRadius: 999,
            fontWeight: 800,
          }}
        >
          Free to launch
        </span>
        <span style={{ color: "#BDB9AC" }}>5% only on delivered and paid merchandise</span>
      </div>
    </div>,
    ogSize,
  );
}
