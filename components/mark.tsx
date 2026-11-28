const rays = Array.from({ length: 8 }, (_, i) => i * 45);

// The original Helioforge mark: a solar aperture around a forged hexagonal core.
export function Mark({ size = 32, tile = false }: { size?: number; tile?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      {tile ? <rect width="64" height="64" rx="16" fill="#0B0C0E" /> : null}
      <g transform="translate(32 32)" fill={tile ? "#F3EEE4" : "currentColor"}>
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
      <polygon fill="#E8A317" points="32,22.2 40.5,27.1 40.5,36.9 32,41.8 23.5,36.9 23.5,27.1" />
    </svg>
  );
}
