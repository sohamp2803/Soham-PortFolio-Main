import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CursorProvider } from "./context/CursorContext";
import Preloader from "./components/Preloader";
import MobileMenu from "./components/MobileMenu";
import HeroSection from "./components/HeroSection";
import MarqueeSection from "./components/MarqueeSection";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import ContactSection from "./components/ContactSection";
import FooterSection from "./components/FooterSection";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const page1Ref = useRef(null);
  const heroTlRef = useRef(null);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);

    const handleBeforeUnload = () => {
      window.scrollTo(0, 0);
    };
    window.addEventListener("beforeunload", handleBeforeUnload);

    const ctx = gsap.context(() => {
      heroTlRef.current = gsap
        .timeline({ paused: true })
        .from(".logo-txt", {
          y: -15,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
        })
        .from(
          ".links",
          {
            y: -15,
            opacity: 0,
            duration: 0.6,
            stagger: 0.15,
            ease: "power3.out",
          },
          "-=0.4"
        )
        .from(
          ".nav-btn",
          {
            scale: 0.8,
            opacity: 0,
            duration: 0.6,
            ease: "back.out(1.7)",
          },
          "-=0.3"
        )
        .from(
          ".hero-h1",
          {
            y: 30,
            opacity: 0,
            duration: 1,
            ease: "power4.out",
          },
          "-=0.2"
        )
        .from(
          ".span-webdev",
          {
            y: 20,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.6"
        )
        .from(
          ".chibi-img",
          {
            scale: 0.9,
            y: 20,
            opacity: 0,
            duration: 1,
            ease: "back.out(1.5)",
          },
          "-=0.5"
        );
    }, page1Ref);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
      ctx.revert();
    };
  }, []);

  const handleRevealHero = useCallback(() => {
    if (!page1Ref.current) return;
    gsap.to(page1Ref.current, {
      opacity: 1,
      duration: 0.5,
      delay: 0.4,
      onComplete: () => {
        heroTlRef.current?.play();
      },
    });
  }, []);

  return (
    <CursorProvider>
      <div id="app" className="h-full w-full">
        <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
        <Preloader onRevealHero={handleRevealHero} />
        <HeroSection page1Ref={page1Ref} onOpenMenu={() => setMenuOpen(true)} />
        <MarqueeSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
        <FooterSection />
      </div>
    </CursorProvider>
  );
}
