import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export default function Preloader({ onRevealHero }) {
  const [count, setCount] = useState(0);
  const [hidden, setHidden] = useState(false);
  const counterRef = useRef(null);
  const overlayRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    let timerId = null;
    let currentValue = 0;

    const updateCounter = () => {
      if (cancelled) return;

      if (currentValue === 100) {
        gsap.to(counterRef.current, {
          opacity: 0,
          duration: 0.3,
          onComplete: () => {
            if (!cancelled && counterRef.current) {
              counterRef.current.style.display = "none";
            }
          },
        });

        const bars = overlayRef.current?.querySelectorAll(".bar");
        if (bars) {
          gsap.to(bars, {
            height: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: "power4.inOut",
            onComplete: () => {
              if (!cancelled) {
                setHidden(true);
              }
            },
          });
        }

        if (onRevealHero) {
          onRevealHero();
        }
        return;
      }

      currentValue += Math.floor(Math.random() * 10) + 1;
      if (currentValue > 100) currentValue = 100;

      setCount(currentValue);

      const delay = Math.floor(Math.random() * 200) + 50;
      timerId = setTimeout(updateCounter, delay);
    };

    updateCounter();

    return () => {
      cancelled = true;
      if (timerId) clearTimeout(timerId);
    };
  }, [onRevealHero]);

  if (hidden) return null;

  return (
    <>
      <h1
        ref={counterRef}
        className="counter fixed bottom-5 right-5 md:bottom-12.5 md:right-12.5 text-[8rem] md:text-[15rem] text-[aliceblue] font-aeonik z-10000 select-none pointer-events-none leading-none"
      >
        {count}%
      </h1>
      <div
        ref={overlayRef}
        className="overlay fixed top-0 left-0 w-screen h-screen z-9999 flex pointer-events-none"
      >
        {Array.from({ length: 10 }).map((_, idx) => (
          <div key={idx} className="bar w-[10vw] h-[105vh] bg-[#1a1a1a]" />
        ))}
      </div>
    </>
  );
}
