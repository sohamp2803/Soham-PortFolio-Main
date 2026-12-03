import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { usePortfolio } from "../context/PortfolioContext";
import { getContent } from "../data/fallbackData";

export default function MobileMenu({ isOpen, onClose }) {
  const { content } = usePortfolio();
  const MOBILE_LINKS = getContent(content, "nav").mobileLinks || [];
  const menuBoxRef = useRef(null);
  const closeBtnRef = useRef(null);
  const tlRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = menuBoxRef.current?.querySelectorAll("h3");
      tlRef.current = gsap
        .timeline({ paused: true })
        .to(menuBoxRef.current, {
          right: 0,
          duration: 0.6,
          ease: "power3.out",
        })
        .from(
          items,
          {
            x: 100,
            opacity: 0,
            stagger: 0.15,
            duration: 0.4,
            ease: "power3.out",
          },
          "-=0.2"
        )
        .from(
          closeBtnRef.current,
          {
            opacity: 0,
            scale: 0.5,
            duration: 0.3,
            ease: "back.out(1.7)",
          },
          "-=0.2"
        );
    }, menuBoxRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!tlRef.current) return;
    if (isOpen) {
      tlRef.current.play();
    } else {
      tlRef.current.reverse();
    }
  }, [isOpen]);

  const handleLinkClick = (targetSelector) => {
    onClose();
    document.querySelector(targetSelector)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <div
      ref={menuBoxRef}
      className="menu-box fixed top-0 right-[-70%] h-screen w-[70%] bg-[rgba(20,20,20,0.95)] backdrop-blur-[10px] z-9999 flex flex-col justify-center gap-7.5 pl-8"
    >
      {MOBILE_LINKS.map((item) => (
        <h3
          key={item.id}
          id={item.id}
          onClick={() => handleLinkClick(item.target)}
          className="mobile-nav-item relative inline-block w-fit font-aeonik text-[2.5rem] text-white cursor-pointer"
        >
          {item.label}
        </h3>
      ))}
      <div ref={closeBtnRef} className="close-btn" onClick={onClose}>
        <span className="material-symbols-outlined text-white p-2 rounded-full bg-[#333] absolute top-5 right-5 text-[1.5rem] cursor-pointer flex items-center justify-center">
          close
        </span>
      </div>
    </div>
  );
}
