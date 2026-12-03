import { createContext, useContext, useEffect, useRef, useCallback } from "react";
import { gsap } from "gsap";

const CURSOR_GRADIENT =
  "linear-gradient(135deg, #FAFAFA 0%, #C7EEFF 33%, #0077C0 66%, #1D242B 100%)";

const CursorContext = createContext({
  expandCursor: () => {},
  resetCursor: () => {},
});

export function CursorProvider({ children }) {
  const cursorRef = useRef(null);

  useEffect(() => {
    const cursorEl = cursorRef.current;
    if (!cursorEl) return;

    const handleMouseMove = (e) => {
      gsap.to(cursorEl, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.5,
        ease: "power3.out",
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const expandCursor = useCallback((scale = 2) => {
    if (!cursorRef.current) return;
    gsap.to(cursorRef.current, {
      scale,
      background: CURSOR_GRADIENT,
      duration: 0.3,
    });
  }, []);

  const resetCursor = useCallback(() => {
    if (!cursorRef.current) return;
    gsap.to(cursorRef.current, {
      scale: 1,
      background: "white",
      duration: 0.3,
    });
  }, []);

  return (
    <CursorContext.Provider value={{ expandCursor, resetCursor }}>
      <div
        ref={cursorRef}
        className="cursor hidden md:block fixed top-0 left-0 h-5 w-5 pointer-events-none rounded-full bg-white z-[999]"
      />
      {children}
    </CursorContext.Provider>
  );
}

export function useCursor() {
  return useContext(CursorContext);
}
