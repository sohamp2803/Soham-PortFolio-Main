import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePortfolio } from "../context/PortfolioContext";
import { getContent } from "../data/fallbackData";
import { useCursor } from "../context/CursorContext";

gsap.registerPlugin(ScrollTrigger);

const CONTACT_SPARKLES = [
  "top-[15%] left-[60%] text-[2rem] animate-sparkle-slow",
  "top-[75%] left-[55%] text-[1.8rem] animate-sparkle-mid",
  "top-[20%] left-[88%] text-[2.2rem] opacity-60 animate-sparkle-rotate",
  "top-[85%] left-[82%] text-[1.6rem] animate-sparkle-fast",
];

export default function ContactSection() {
  const { expandCursor, resetCursor } = useCursor();
  const { content } = usePortfolio();
  const contactData = getContent(content, "contact");
  const CONTACT_ITEMS = contactData.items || [];
  const SOCIAL_LINKS = getContent(content, "social").links || [];
  const titleSectionRef = useRef(null);
  const page5Ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const page5TlTitle = gsap.timeline({
        scrollTrigger: {
          trigger: titleSectionRef.current,
          start: "top top",
          end: "+=100%",
          pin: true,
          scrub: true,
        },
      });

      page5TlTitle
        .to(".right-bg-p5", {
          scaleX: 1,
          ease: "none",
        })
        .to(
          ".socialDiv h1",
          {
            color: "#0A192F",
            ease: "none",
          },
          0,
        );

      const page5Tl = gsap.timeline({
        scrollTrigger: {
          trigger: page5Ref.current,
          start: "top 60%",
          end: "+=50%",
          scrub: 1,
          toggleActions: "play none none none",
        },
      });

      page5Tl
        .fromTo(
          ".contact-main-heading",
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
        )
        .fromTo(
          ".contact-item",
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.12,
            ease: "power3.out",
          },
          "-=0.4",
        )
        .fromTo(
          ".social-icon-box",
          { scale: 0.5, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: "back.out(1.7)",
          },
          "-=0.3",
        )
        .fromTo(
          ".resume-btn",
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.15,
            ease: "power3.out",
          },
          "-=0.3",
        )
        .fromTo(
          ".work-together-txt",
          { x: 40, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
          "-=0.6",
        );
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      <div
        ref={titleSectionRef}
        onMouseEnter={() => expandCursor(2)}
        onMouseLeave={resetCursor}
        className="page-5-title h-screen w-full bg-[#9ad872] flex items-center justify-center text-[#0a192f] overflow-hidden relative"
      >
        <div className="right-bg-p5 absolute top-0 left-0 w-full h-full bg-white origin-left scale-x-0 z-1" />
        <div className="socialDiv relative z-2 text-center px-4">
          <h1 className="text-[3.2rem] min-[481px]:text-[4.5rem] md:text-[15rem] font-mediasans tracking-[2px] md:tracking-[5px] leading-none">
            Contact &amp; Social
          </h1>
          {/* Big Contact heading is dynamic below */}
        </div>
      </div>

      <div
        ref={page5Ref}
        id="p5"
        className="page-5 h-auto md:h-full w-full relative bg-[#0b0b0b] flex items-center justify-center px-5 py-10 md:px-20 md:py-25 overflow-hidden"
      >
        {CONTACT_SPARKLES.map((posClass, idx) => (
          <i
            key={idx}
            className={`ri-shining-fill sparkle absolute text-[#9ad872] pointer-events-none z-5 opacity-70 drop-shadow-[0_0_8px_#9ad872] will-change-transform ${posClass}`}
          />
        ))}

        <div className="contact-container w-full max-w-325 flex flex-col md:flex-row justify-between items-start md:items-center gap-12.5 md:gap-0">
          <div className="contact-left flex flex-col items-start gap-5 w-full md:w-auto md:max-w-[45%] shrink-0">
            <h2 className="contact-main-heading font-mediasans text-[6rem] text-white mb-1.25 tracking-[2px] leading-none">
              Contact
            </h2>

            {CONTACT_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noreferrer" : undefined}
                className="contact-item flex items-start gap-3.75 no-underline text-inherit transition-opacity duration-300 ease-out hover:opacity-70"
              >
                <span className="material-symbols-outlined arrow-icon text-white text-[1.5rem] mt-1 pointer-events-none">
                  arrow_outward
                </span>
                <div className="contact-text">
                  <h3 className="font-aeonik text-[1.1rem] text-[#888] font-normal mb-0.5">
                    {item.label}
                  </h3>
                  <p className="font-alan text-[1.25rem] text-white font-semibold leading-[1.4] max-w-105">
                    {item.value}
                  </p>
                </div>
              </a>
            ))}

            <div className="social-icons-row flex gap-3.75 mt-1.25">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  aria-label={link.label}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noreferrer" : undefined}
                  className="social-icon-box group w-11.25 h-11.25 rounded-full bg-white/8 border border-white/15 flex items-center justify-center text-white no-underline transition-all duration-300 ease-out hover:bg-white hover:text-black hover:border-white hover:-translate-y-1"
                >
                  {link.type === "icon" ? (
                    <i
                      className={`${link.className} text-[1.3rem] text-white group-hover:text-black`}
                    />
                  ) : (
                    <span className="material-symbols-outlined text-[1.3rem] text-white group-hover:text-black">
                      {link.iconName}
                    </span>
                  )}
                </a>
              ))}
            </div>

            <div className="resume-buttons flex gap-3.75 mt-5 flex-wrap">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="resume-btn py-2.5 px-5 rounded-full no-underline font-aeonik text-[0.9rem] font-semibold border border-white text-white transition-all duration-300 ease-out hover:bg-white hover:text-black"
              >
                View Resume
              </a>
              <a
                href="/resume.pdf"
                download
                className="resume-btn py-2.5 px-5 rounded-full no-underline font-aeonik text-[0.9rem] font-semibold border border-white text-white transition-all duration-300 ease-out hover:bg-white hover:text-black"
              >
                Download CV
              </a>
            </div>
          </div>

          <div className="contact-right flex items-center justify-center md:ml-auto">
            <h1 className="work-together-txt font-mediasans text-[3.5rem] md:text-[10rem] text-white leading-[1.1] tracking-[2px] text-left">
              {contactData.rightHeading || "Let's Work Together"}
            </h1>
          </div>
        </div>
      </div>
    </>
  );
}
