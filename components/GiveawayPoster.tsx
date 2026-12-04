import type { ReactNode } from "react";
import { Fraunces } from "next/font/google";
import {
  GIVEAWAY_EYEBROW,
  GIVEAWAY_FINE_PRINT,
  GIVEAWAY_HEADLINE,
  GIVEAWAY_IMAGE,
  GIVEAWAY_IMAGE_ALT,
  GIVEAWAY_SUBTITLE,
  GIVEAWAY_TITLE
} from "@/lib/giveaway";

const display = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap"
});

// Soft-pink pill on the burgundy panel (colours taken from the campaign photo).
export const GIVEAWAY_CTA_CLASS =
  "inline-flex items-center justify-center whitespace-nowrap rounded-full bg-[#ffc8dc] px-7 py-3.5 text-sm font-bold text-[#5a0f22] shadow-lg transition-transform duration-300 hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-95";

const PANEL_BG = "radial-gradient(120% 100% at 0% 0%, #9b2445 0%, #6e1430 48%, #470a1e 100%)";

interface Props {
  variant: "banner" | "popup";
  cta?: ReactNode;
  headingId?: string;
}

// Christmas giveaway poster built around the campaign photo (public/christmas-giveaway-iphone.webp).
// Banner: photo beside the copy from lg up, photo on top below that. Popup: photo on top.
export default function GiveawayPoster({ variant, cta, headingId }: Props) {
  const isPopup = variant === "popup";
  const Heading = isPopup ? "p" : "h2";

  const copy = (
    <div className={isPopup ? "px-6 pb-8 pt-6 text-center" : "px-6 py-9 sm:px-10 lg:px-12 lg:py-12"}>
      <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#ffc8dc]">{GIVEAWAY_EYEBROW}</p>
      <Heading
        id={headingId}
        className={
          display.className +
          " mt-3 font-semibold italic leading-[1.02] tracking-tight text-white " +
          (isPopup ? "text-[2rem]" : "text-4xl sm:text-5xl")
        }
        style={{ fontVariationSettings: '"opsz" 96' }}
      >
        {GIVEAWAY_TITLE}
      </Heading>
      <p className={"mt-4 font-bold leading-snug text-white " + (isPopup ? "text-lg" : "text-xl sm:text-2xl")}>
        {GIVEAWAY_HEADLINE}
      </p>
      <p className={"mt-3 text-sm leading-relaxed text-white/80 sm:text-base " + (isPopup ? "mx-auto max-w-[19rem]" : "max-w-lg")}>
        {GIVEAWAY_SUBTITLE}
      </p>
      {cta ? <div className="mt-6">{cta}</div> : null}
      <p className={"mt-4 text-xs text-white/60 " + (isPopup ? "mx-auto max-w-[18rem]" : "")}>{GIVEAWAY_FINE_PRINT}</p>
    </div>
  );

  if (isPopup) {
    return (
      <div className="overflow-hidden rounded-[2rem]" style={{ background: PANEL_BG }}>
        <div className="relative aspect-[5/4] w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={GIVEAWAY_IMAGE} alt={GIVEAWAY_IMAGE_ALT} className="h-full w-full object-cover" style={{ objectPosition: "50% 30%" }} />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent to-[#6e1430]" aria-hidden />
        </div>
        {copy}
      </div>
    );
  }

  return (
    <div className="grid overflow-hidden rounded-[2rem] shadow-soft lg:grid-cols-[1.1fr_1fr]" style={{ background: PANEL_BG }}>
      <div className="order-2 flex items-center lg:order-1">{copy}</div>
      <div className="relative order-1 aspect-[4/3] w-full sm:aspect-[16/10] lg:order-2 lg:aspect-auto lg:min-h-[30rem]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={GIVEAWAY_IMAGE}
          alt={GIVEAWAY_IMAGE_ALT}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: "50% 28%" }}
        />
        {/* Blend the photo into the panel: downward on mobile, leftward on desktop. */}
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-transparent to-[#6e1430] lg:hidden" aria-hidden />
        <div className="absolute inset-y-0 left-0 hidden w-24 bg-gradient-to-r from-[#6e1430] to-transparent lg:block" aria-hidden />
      </div>
    </div>
  );
}
