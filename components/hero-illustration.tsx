import { Check } from "lucide-react";

const rays = Array.from({ length: 8 }, (_, i) => i * 45);

const cards = [
  {
    kicker: "Order #1042",
    title: "Delivered",
    detail: "Rs 4,850 · Lahore",
    tone: "green",
    slot: "a",
  },
  {
    kicker: "Bank transfer",
    title: "Proof received",
    detail: "Screenshot via WhatsApp",
    tone: "yellow",
    slot: "b",
  },
  {
    kicker: "Cash on delivery",
    title: "Rs 12,400",
    detail: "Collected today",
    tone: "charcoal",
    slot: "c",
  },
] as const;

// Static first paint, and the whole picture when motion is reduced or WebGL is unavailable.
export function HeroIllustration() {
  return (
    <div className="hero-illustration" aria-hidden="true">
      <svg viewBox="-200 -200 400 400" className="hero-illustration__sun">
        <defs>
          <radialGradient id="hero-glow">
            <stop offset="0" stopColor="#FFEC96" stopOpacity="0.95" />
            <stop offset="0.3" stopColor="#F4CE38" stopOpacity="0.45" />
            <stop offset="1" stopColor="#E8A317" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="hero-hex" x1="0" y1="-1" x2="0" y2="1">
            <stop offset="0" stopColor="#FFE27A" />
            <stop offset="1" stopColor="#E8A317" />
          </linearGradient>
        </defs>
        <circle r="190" fill="url(#hero-glow)" />
        <ellipse
          rx="176"
          ry="58"
          fill="none"
          stroke="#F4CE38"
          strokeOpacity="0.4"
          strokeWidth="1.5"
          transform="rotate(-8)"
        />
        <ellipse
          rx="196"
          ry="78"
          fill="none"
          stroke="#F3EEE4"
          strokeOpacity="0.14"
          strokeWidth="1"
          transform="rotate(-4)"
        />
        <g fill="#F3EEE4">
          {rays.map((angle) => (
            <rect
              key={angle}
              x="-8.5"
              y="-108"
              width="17"
              height="42"
              rx="8.5"
              transform={`rotate(${angle})`}
            />
          ))}
        </g>
        <polygon points="0,-46 39.8,-23 39.8,23 0,46 -39.8,23 -39.8,-23" fill="url(#hero-hex)" />
      </svg>
      {cards.map((card) => (
        <div key={card.slot} className={`float-card float-card--${card.slot}`}>
          <span className={`float-card__badge float-card__badge--${card.tone}`}>
            <Check size={16} strokeWidth={3} />
          </span>
          <span className="float-card__text">
            <span className="float-card__kicker">{card.kicker}</span>
            <span className="float-card__title">{card.title}</span>
            <span className="float-card__detail">{card.detail}</span>
          </span>
        </div>
      ))}
    </div>
  );
}
