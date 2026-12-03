import { useRef } from "react";
import { gsap } from "gsap";
import { usePortfolio } from "../context/PortfolioContext";
import { getContent } from "../data/fallbackData";

export default function MarqueeSection() {
  const trackRef = useRef(null);
  const { content } = usePortfolio();
  const MARQUEE_ITEMS = getContent(content, "marquee").items || [];

  const handleMouseEnter = () => {
    const spans = trackRef.current?.querySelectorAll("span");
    if (!spans) return;
    gsap.to(spans, {
      color: "black",
      webkitTextStroke: "0",
      duration: 0.5,
      ease: "back.out(1.7)",
    });
  };

  const handleMouseLeave = () => {
    const spans = trackRef.current?.querySelectorAll("span");
    if (!spans) return;
    gsap.to(spans, {
      color: "transparent",
      webkitTextStroke: "2px black",
      duration: 0.3,
      ease: "power3.in",
    });
  };

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="marquee-section w-full overflow-hidden bg-white whitespace-nowrap py-5 border-y-2 border-white"
    >
      <div
        ref={trackRef}
        className="marquee-track inline-block whitespace-nowrap animate-marquee"
      >
        {MARQUEE_ITEMS.map((text, idx) => (
          <span
            key={idx}
            className="text-[6rem] font-mediasans text-transparent text-stroke-black-2 mr-10 uppercase leading-none"
          >
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}
