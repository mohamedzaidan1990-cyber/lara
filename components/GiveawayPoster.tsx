import type { CSSProperties, ReactNode } from "react";
import { Fraunces } from "next/font/google";
import {
  GIVEAWAY_EYEBROW,
  GIVEAWAY_FINE_PRINT,
  GIVEAWAY_HEADLINE,
  GIVEAWAY_SUBTITLE,
  GIVEAWAY_TITLE
} from "@/lib/giveaway";

const display = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap"
});

const GOLD = "#e9c46a";

// Gold pill, same as the Holiday Edit CTA so the two posters feel related.
export const GIVEAWAY_CTA_CLASS =
  "inline-flex items-center justify-center whitespace-nowrap rounded-full bg-[#e9c46a] px-7 py-3.5 text-sm font-bold text-ink shadow-lg transition-transform duration-300 hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-95";

interface Props {
  variant: "banner" | "popup";
  cta?: ReactNode;
  headingId?: string;
}

// Christmas giveaway poster: deep pine green (so it reads apart from the
// burgundy Holiday Edit poster right under it), a gold-wrapped phone prize and
// a little stack of presents.
export default function GiveawayPoster({ variant, cta, headingId }: Props) {
  const isPopup = variant === "popup";
  const Heading = isPopup ? "p" : "h2";

  return (
    <div
      className={
        "relative isolate overflow-hidden rounded-[2rem] text-cream " +
        (isPopup ? "px-7 pb-9 pt-9" : "px-6 py-10 sm:px-10 lg:px-14 lg:py-12")
      }
      style={{ background: "radial-gradient(120% 95% at 85% 0%, #1f6b4a 0%, #0f3d2b 48%, #082519 100%)" }}
    >
      {/* Snow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.6) 1px, transparent 1.6px), radial-gradient(circle, rgba(233,196,106,0.45) 1.3px, transparent 2px)",
          backgroundSize: "79px 79px, 127px 127px",
          backgroundPosition: "0 0, 37px 61px"
        }}
      />

      <Sparkle className="holiday-twinkle absolute text-[#e9c46a]" style={isPopup ? { left: "1.5rem", top: "1.6rem", width: "1rem", height: "1rem" } : { left: "46%", top: "1.8rem", width: "1.2rem", height: "1.2rem" }} />
      <Sparkle className="holiday-twinkle absolute text-white/80" style={{ ...(isPopup ? { right: "1.6rem", top: "12.5rem", width: "0.8rem", height: "0.8rem" } : { right: "6%", bottom: "2.2rem", width: "1rem", height: "1rem" }), animationDelay: "1.3s" }} />

      <div
        className={
          isPopup
            ? "flex flex-col items-center text-center"
            : "flex flex-col-reverse items-start gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-14"
        }
      >
        {isPopup ? <Prize isPopup /> : null}

        <div className={isPopup ? "mt-6" : "max-w-2xl"}>
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#e9c46a]">{GIVEAWAY_EYEBROW}</p>
          <Heading
            id={headingId}
            className={
              display.className +
              " mt-3 font-semibold italic leading-[1.02] tracking-tight " +
              (isPopup ? "text-[2.1rem]" : "text-4xl sm:text-5xl lg:text-6xl")
            }
            style={{ fontVariationSettings: '"opsz" 96' }}
          >
            {GIVEAWAY_TITLE}
          </Heading>
          <p className={"mt-4 font-bold leading-snug text-white " + (isPopup ? "text-lg" : "text-xl sm:text-2xl")}>
            {GIVEAWAY_HEADLINE}
          </p>
          <p className={"mt-3 text-sm leading-relaxed text-cream/80 sm:text-base " + (isPopup ? "mx-auto max-w-[18rem]" : "max-w-xl")}>
            {GIVEAWAY_SUBTITLE}
          </p>
          {cta ? <div className="mt-6">{cta}</div> : null}
          <p className={"mt-4 text-xs text-cream/60 " + (isPopup ? "mx-auto max-w-[17rem]" : "")}>{GIVEAWAY_FINE_PRINT}</p>
        </div>

        {!isPopup ? <Prize isPopup={false} /> : null}
      </div>
    </div>
  );
}

// A generic phone (no brand marks) tied with a gold ribbon, plus presents.
function Prize({ isPopup }: { isPopup: boolean }) {
  return (
    <div aria-hidden className={"relative shrink-0 " + (isPopup ? "h-44 w-48" : "h-56 w-60 self-center sm:h-64 sm:w-72")}>
      {/* glow */}
      <div className="absolute inset-0 rounded-full blur-2xl" style={{ background: "radial-gradient(circle, rgba(233,196,106,0.35), transparent 65%)" }} />
      <svg viewBox="0 0 240 220" className="relative h-full w-full overflow-visible" style={{ filter: "drop-shadow(0 16px 18px rgba(0,0,0,0.45))" }}>
        {/* presents, back */}
        <g transform="translate(150 132) rotate(6)">
          <rect width="70" height="62" rx="6" fill="#c62f88" />
          <rect x="30" width="10" height="62" fill={GOLD} />
          <rect y="22" width="70" height="9" fill={GOLD} />
          <path d="M35 0 C22 -18 6 -8 22 2 M35 0 C48 -18 64 -8 48 2" fill="none" stroke={GOLD} strokeWidth="5" strokeLinecap="round" />
        </g>
        <g transform="translate(6 150) rotate(-7)">
          <rect width="58" height="50" rx="6" fill="#f4efe6" />
          <rect x="24" width="9" height="50" fill="#b8202f" />
          <rect y="18" width="58" height="8" fill="#b8202f" />
          <path d="M28 0 C18 -14 4 -6 17 2 M28 0 C38 -14 52 -6 39 2" fill="none" stroke="#b8202f" strokeWidth="4.5" strokeLinecap="round" />
        </g>
        {/* phone */}
        <g transform="translate(70 14) rotate(-8 50 95)">
          <rect width="100" height="190" rx="20" fill="#2b2b2e" />
          <rect x="4" y="4" width="92" height="182" rx="17" fill="#3a3a3f" />
          <rect x="10" y="12" width="44" height="44" rx="11" fill="#1d1d20" />
          <circle cx="22" cy="24" r="7.5" fill="#0c0c0e" stroke="#55555c" strokeWidth="2" />
          <circle cx="42" cy="24" r="7.5" fill="#0c0c0e" stroke="#55555c" strokeWidth="2" />
          <circle cx="22" cy="44" r="7.5" fill="#0c0c0e" stroke="#55555c" strokeWidth="2" />
          <circle cx="42" cy="44" r="3" fill="#e8d9a8" />
          {/* ribbon around the phone */}
          <rect x="44" y="0" width="12" height="190" fill={GOLD} />
          <rect x="0" y="104" width="100" height="12" fill={GOLD} />
          <path d="M50 110 C26 84 8 104 34 116 M50 110 C74 84 92 104 66 116" fill="none" stroke={GOLD} strokeWidth="7" strokeLinecap="round" />
          <path d="M48 114 L36 140 M52 114 L64 140" stroke={GOLD} strokeWidth="6" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
}

function Sparkle({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} style={style} fill="currentColor">
      <path d="M12 0C12.8 7 17 11.2 24 12C17 12.8 12.8 17 12 24C11.2 17 7 12.8 0 12C7 11.2 11.2 7 12 0Z" />
    </svg>
  );
}
