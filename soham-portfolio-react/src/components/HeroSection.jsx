import { useRef } from "react";
import { gsap } from "gsap";
import { usePortfolio } from "../context/PortfolioContext";
import { getContent } from "../data/fallbackData";
import { useCursor } from "../context/CursorContext";
import chibiImg from "../assets/photos/chibi.png";

const LOGO_FIRST = ["S", "O", "H", "A", "M"];
const LOGO_LAST = ["P", "A", "R", "M", "A", "R"];

export default function HeroSection({ page1Ref, onOpenMenu }) {
  const { expandCursor, resetCursor } = useCursor();
  const { content } = usePortfolio();
  const nav = getContent(content, "nav");
  const hero = getContent(content, "hero");
  const NAV_LINKS = nav.navLinks || [];
  const btnRef = useRef(null);
  const heroH1Ref = useRef(null);
  const heroH2Ref = useRef(null);
  const chibiRef = useRef(null);

  const handleBtnEnter = () => {
    gsap.to(btnRef.current, {
      scale: 1.09,
      duration: 0.4,
      ease: "back.out(2)",
      backgroundColor: "blue",
      color: "white",
    });
  };

  const handleBtnLeave = () => {
    gsap.to(btnRef.current, {
      scale: 1,
      duration: 0.3,
      ease: "power3.in",
      backgroundColor: "white",
      color: "black",
    });
  };

  const handleHeroH1Enter = () => {
    expandCursor(2);
    gsap.to(heroH1Ref.current, {
      color: "white",
      webkitTextStroke: "0",
    });
  };

  const handleHeroH1Leave = () => {
    resetCursor();
    gsap.to(heroH1Ref.current, {
      color: "transparent",
      webkitTextStroke: "2px white",
    });
  };

  const handleChibiEnter = () => {
    gsap.to(chibiRef.current, {
      scale: 1.08,
      duration: 0.4,
      ease: "back.out(1.7)",
    });
  };

  const handleChibiLeave = () => {
    gsap.to(chibiRef.current, {
      scale: 1,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handleHeroH2Enter = () => {
    gsap.to(heroH2Ref.current, {
      color: "transparent",
      webkitTextStroke: "1px blueviolet",
    });
  };

  const handleHeroH2Leave = () => {
    gsap.to(heroH2Ref.current, {
      color: "blueviolet",
      webkitTextStroke: "0",
    });
  };

  const scrollToContact = () => {
    document.querySelector("#p5")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      ref={page1Ref}
      className="page-1 relative h-full w-full text-white p-8 opacity-0"
    >
      <nav
        onMouseEnter={() => expandCursor(2)}
        onMouseLeave={resetCursor}
        className="nav flex flex-col md:flex-row h-auto md:h-[10%] justify-between items-center gap-3.75 md:gap-0 py-4 md:p-4"
      >
        <div className="logo font-mediasans tracking-[2px] select-none cursor-pointer">
          <h1 className="logo-txt text-[2.2rem] md:text-[2rem] leading-none">
            {(nav.logoFirst || LOGO_FIRST).split("").map((ch, idx) => (
              <span key={`f-${idx}`}>{ch}</span>
            ))}{" "}
            {(nav.logoLast || LOGO_LAST).split("").map((ch, idx) => (
              <span key={`l-${idx}`}>{ch}</span>
            ))}
          </h1>
        </div>

        <div className="links hidden md:flex gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-links group no-underline font-aeonik text-[1.3rem] select-none cursor-pointer text-white relative inline-block pb-2.25"
            >
              <span>{link.label}</span>
              <div className="underline absolute rounded-[1em] bottom-0 left-0 w-full h-0.5 bg-[blue] scale-x-0 origin-left transition-transform duration-400 ease-out group-hover:scale-x-100" />
            </a>
          ))}
        </div>

        <button
          ref={btnRef}
          onClick={scrollToContact}
          onMouseEnter={handleBtnEnter}
          onMouseLeave={handleBtnLeave}
          className="nav-btn hidden md:flex items-center gap-2 px-6.25 py-2.5 rounded-[3rem] font-semibold bg-white text-black select-none cursor-pointer outline-none border-none"
        >
          <span className="material-symbols-outlined">arrow_outward</span>
          {nav.ctaText || "Get in Touch"}
        </button>

        <div
          onClick={onOpenMenu}
          className="menu flex md:hidden items-center w-full justify-end pr-4"
        >
          <span className="material-symbols-outlined text-[3rem] select-none cursor-pointer">
            dehaze
          </span>
        </div>
      </nav>

      <div className="hero h-[90%] w-full flex items-center justify-center">
        <div className="main-txt">
          <h1
            ref={heroH1Ref}
            onMouseEnter={handleHeroH1Enter}
            onMouseLeave={handleHeroH1Leave}
            className="hero-h1 text-center font-mediasans text-[4rem] min-[481px]:text-[6rem] md:text-[19rem] tracking-[2px] min-[481px]:tracking-[5px] md:tracking-[20px] text-transparent text-stroke-white-2 leading-none"
          >
            <span id="span-port">{hero.bigText || "PORTFOLIO"}</span>
          </h1>
          <h2
            ref={heroH2Ref}
            onMouseEnter={handleHeroH2Enter}
            onMouseLeave={handleHeroH2Leave}
            className="hero-h2 flex justify-center md:justify-end font-dancing text-[4rem] md:text-[5rem] font-extralight text-[blueviolet] absolute top-[78%] left-1/2 -translate-x-1/2 md:translate-x-0 md:left-[68%] md:top-[73%] select-none cursor-pointer whitespace-nowrap"
          >
            <span id="span-web" className="span-webdev">
              {(hero.scriptFirst || "Web")}&nbsp;
            </span>
            <span className="span-webdev">{hero.scriptLast || "Developer"}</span>
          </h2>
        </div>

        <div
          ref={chibiRef}
          onMouseEnter={handleChibiEnter}
          onMouseLeave={handleChibiLeave}
          className="chibi-img absolute left-1/2 top-[55%] -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
        >
          <img
            src={chibiImg}
            alt="Main-pic"
            className="w-44 min-[481px]:w-[15.3rem] md:w-md h-auto object-cover"
          />
        </div>
      </div>
    </div>
  );
}
