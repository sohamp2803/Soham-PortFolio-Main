import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePortfolio } from "../context/PortfolioContext";
import { getContent } from "../data/fallbackData";
import { useCursor } from "../context/CursorContext";

gsap.registerPlugin(ScrollTrigger);

export default function SkillsSection() {
  const { expandCursor, resetCursor } = useCursor();
  const { content } = usePortfolio();
  const skills = getContent(content, "skills");
  const DEV_ICONS = getContent(content, "devIcons").icons || [];
  const SKILL_CATEGORIES = skills.categories || [];
  const titleSectionRef = useRef(null);
  const page3Ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const page3TlTitle = gsap.timeline({
        scrollTrigger: {
          trigger: titleSectionRef.current,
          start: "top top",
          end: "+=100%",
          pin: true,
          scrub: true,
        },
      });

      page3TlTitle
        .to(".right-bg", {
          scaleX: 1,
          ease: "none",
        })
        .to(
          ".skillDiv h1",
          {
            color: "black",
            ease: "none",
          },
          0
        );

      const page3Tl = gsap.timeline({
        scrollTrigger: {
          trigger: page3Ref.current,
          start: "top 75%",
          end: "bottom 20%",
          toggleActions: "play none none reverse",
        },
      });

      page3Tl
        .from(".header-txt h1", {
          y: 50,
          opacity: 0,
          duration: 1.2,
          ease: "power2.inOut",
        })
        .from(
          ".devicons i, .devicons img",
          {
            y: 30,
            opacity: 0,
            duration: 0.5,
            stagger: 0.1,
            ease: "power2.out",
          },
          "-=1.0"
        )
        .from(
          ".p3-mid-txt h1",
          {
            y: 50,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.3"
        )
        .from(
          ".skill-box",
          {
            y: 60,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: "power3.out",
          },
          "-=0.4"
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
        className="page-3-title h-screen w-full bg-black flex items-center justify-center relative overflow-hidden"
      >
        <div className="right-bg absolute top-0 left-0 w-full h-full bg-white origin-right scale-x-0 z-1" />
        <div className="skillDiv relative z-2">
          <h1 className="text-[3.2rem] min-[481px]:text-[4.5rem] md:text-[15rem] font-mediasans tracking-[2px] md:tracking-[5px] text-white uppercase text-center px-4 md:px-0 leading-none">
            {skills.heading || "Tech & Skills"}
          </h1>
        </div>
      </div>

      <div
        ref={page3Ref}
        id="p3"
        className="page-3 h-auto min-h-screen md:min-h-0 md:h-full w-full bg-black px-6 py-8 md:px-24 md:py-16 flex flex-col justify-between"
      >
        <div className="header-txt">
          <h1
            onMouseEnter={() => expandCursor(2)}
            onMouseLeave={resetCursor}
            className="group text-[2rem] min-[481px]:text-[2.5rem] md:text-[6rem] text-white font-aeonik select-none cursor-pointer relative inline-block pb-2.25 leading-tight"
          >
            {skills.subHeading || "Skills & Tech Stack"}{" "}
            <span className="underline absolute rounded-[1em] bottom-0 left-0 w-full h-0.5 bg-[blue] scale-x-0 origin-left transition-transform duration-400 ease-out group-hover:scale-x-100" />
          </h1>
        </div>

        <div
          onMouseEnter={() => expandCursor(2)}
          onMouseLeave={resetCursor}
          className="devicons h-auto md:h-[20%] flex flex-wrap justify-center md:justify-start gap-[1.2rem] md:gap-8 items-center my-2.5"
        >
          {DEV_ICONS.map((item, idx) => (
            <div
              key={idx}
              className="icon-wrapper inline-block cursor-pointer transition-transform duration-300 ease-in-out hover:-translate-y-2 hover:scale-105"
            >
              {item.type === "icon" ? (
                <i
                  className={`${item.className} text-[2.8rem] min-[481px]:text-[4rem]`}
                />
              ) : (
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-[2.8rem] h-[2.8rem] min-[481px]:w-16 min-[481px]:h-16 object-contain"
                />
              )}
            </div>
          ))}
        </div>

        <div className="p3-mid-txt flex items-center text-white font-aeonik mt-3.75 -mb-1.25 select-none cursor-pointer">
          <h1
            onMouseEnter={() => expandCursor(2)}
            onMouseLeave={resetCursor}
            className="group text-[1.6rem] min-[481px]:text-[2.2rem] md:text-[5rem] relative inline-block pb-2.25 leading-tight"
          >
            {skills.creativeHeading || "Creative Skills"}{" "}
            <span className="underline absolute rounded-[1em] bottom-0 left-0 w-full h-0.5 bg-[blue] scale-x-0 origin-left transition-transform duration-400 ease-out group-hover:scale-x-100" />
          </h1>
        </div>

        <div
          onMouseEnter={() => expandCursor(2)}
          onMouseLeave={resetCursor}
          className="skills-grid grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-7.5 mb-8 md:mb-0"
        >
          {SKILL_CATEGORIES.map((category) => (
            <div
              key={category.title}
              className="skill-box h-auto md:h-[90%] bg-transparent border border-[#222] rounded-[20px] p-7.5 text-left transition-[transform,border-color] duration-300 ease-out hover:-translate-y-2.5 hover:border-[blue]"
            >
              <h3 className="text-white font-alan text-[1.5rem] mb-5 border-b-2 border-[blue] pb-2.5">
                {category.title}
              </h3>
              <ul className="list-none p-0 m-0">
                {category.items.map((skill) => (
                  <li
                    key={skill}
                    className="skill-list-item text-[#ccc] font-alan text-[1.1rem] mb-3 relative pl-3.75"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
