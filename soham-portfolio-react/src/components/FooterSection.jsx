import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const FOOTER_SPARKLES = [
  "top-[20%] left-[15%] text-[2.2rem] animate-sparkle-slow",
  "top-[70%] left-[20%] text-[1.8rem] animate-sparkle-mid",
  "top-[25%] left-[80%] text-[2rem] animate-sparkle-rotate",
  "top-[75%] left-[85%] text-[1.6rem] animate-sparkle-fast",
];

export default function FooterSection() {
  const footerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const footerTl = gsap.timeline({
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 80%",
          end: "bottom+=200 bottom",
          scrub: 1.5,
        },
      });

      footerTl
        .fromTo(
          ".last-upper-txt h1",
          { y: 150, opacity: 0 },
          { y: 0, opacity: 1, ease: "power2.out" }
        )
        .fromTo(
          ".last-lower-txt h1",
          { y: 100, opacity: 0 },
          { y: 0, opacity: 1, ease: "power2.out" },
          "-=0.3"
        );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="footer h-screen w-full bg-black flex flex-col justify-center items-center relative z-10 overflow-hidden"
    >
      {FOOTER_SPARKLES.map((posClass, idx) => (
        <i
          key={idx}
          className={`ri-shining-fill sparkle absolute text-[#9ad872] pointer-events-none z-5 opacity-70 drop-shadow-[0_0_8px_#9ad872] will-change-transform ${posClass}`}
        />
      ))}

      <div className="last-upper-txt">
        <h1 className="text-white font-mediasans text-[5rem] min-[481px]:text-[8rem] md:text-[18rem] tracking-[5px] md:tracking-[13px] leading-none">
          Thank
        </h1>
      </div>
      <div className="last-lower-txt text-[#9ad872] absolute top-[53%] md:top-[55%] left-1/2">
        <h1 className="font-greatvibes text-[4rem] min-[481px]:text-[6rem] md:text-[13rem] font-extralight leading-none">
          You
        </h1>
      </div>
    </footer>
  );
}
