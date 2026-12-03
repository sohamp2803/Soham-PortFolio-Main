import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePortfolio } from "../context/PortfolioContext";
import { getContent } from "../data/fallbackData";
import { bgToHex } from "./ProjectsSection.helpers.js";
import { useCursor } from "../context/CursorContext";
import pikachuImg from "../assets/photos/Pikachu.png";
import aetherImg from "../assets/photos/AetherOS (2).png";
import finTrackImg from "../assets/photos/FinTrackPro.png";
import teaLeavesImg from "../assets/photos/tealeavestea.png";

const LOCAL_IMAGES = {
  "Pikachu Landing": pikachuImg,
  AetherOS: aetherImg,
  "FinTrack Pro": finTrackImg,
  "Tea Leaves Clone": teaLeavesImg,
};

gsap.registerPlugin(ScrollTrigger);

export default function ProjectsSection() {
  const { expandCursor, resetCursor } = useCursor();
  const { content } = usePortfolio();
  const projectsData = getContent(content, "projects");
  const PROJECTS = projectsData.items || [];
  const titleSectionRef = useRef(null);
  const page4Ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const page4TlTitle = gsap.timeline({
        scrollTrigger: {
          trigger: titleSectionRef.current,
          start: "top top",
          end: "+=100%",
          pin: true,
          scrub: true,
        },
      });

      page4TlTitle
        .to(".right-bg-p4", {
          scaleX: 1,
          ease: "none",
        })
        .to(
          ".projectDiv h1",
          {
            color: "#0A192F",
            ease: "none",
          },
          0
        );

      const cards = page4Ref.current?.querySelectorAll(".pro-1");
      cards?.forEach((card) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            end: "top 30%",
            scrub: 0.5,
            anticipatePin: 1,
            toggleActions: "play none none reverse",
          },
          y: 100,
          opacity: 0,
          scale: 0.95,
          ease: "power2.out",
        });
      });
    });

    return () => ctx.revert();
  }, []);

  const handleCardEnter = (e) => {
    expandCursor(2.5);
    gsap.to(e.currentTarget, {
      y: -10,
      boxShadow: "0 25px 50px rgba(0, 0, 0, 0.8)",
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handleCardLeave = (e) => {
    resetCursor();
    gsap.to(e.currentTarget, {
      y: 0,
      boxShadow: "0 20px 40px rgba(0, 0, 0, 0.6)",
      duration: 0.3,
      ease: "power2.in",
    });
  };

  const handleImgEnter = (e) => {
    gsap.to(e.currentTarget, {
      scale: 1.08,
      duration: 0.4,
      ease: "power2.out",
    });
  };

  const handleImgLeave = (e) => {
    gsap.to(e.currentTarget, {
      scale: 1,
      duration: 0.4,
      ease: "power2.out",
    });
  };

  return (
    <>
      <div
        ref={titleSectionRef}
        onMouseEnter={() => expandCursor(2)}
        onMouseLeave={resetCursor}
        className="page-4-title h-screen w-full flex items-center justify-center text-[#0a192f] overflow-hidden relative"
        style={{
          background:
            "linear-gradient(135deg, #321e48 0%, #43637e 33%, #65dcd5 66%, #d9fff4 100%)",
        }}
      >
        <div className="right-bg-p4 absolute top-0 left-0 w-full h-full bg-white origin-left scale-x-0 z-1" />
        <div className="projectDiv relative z-2">
          <h1 className="text-[3.2rem] min-[481px]:text-[4.5rem] md:text-[15rem] font-mediasans tracking-[2px] md:tracking-[5px] text-center px-4 md:px-0 leading-none">
            Projects
          </h1>
        </div>
      </div>

      <div
        ref={page4Ref}
        id="p4"
        className="page-4 w-full h-auto min-h-screen bg-[#0b0b0b] py-12 px-5 md:pt-25 md:px-12.5 md:pb-37.5 flex flex-col items-center gap-10 md:gap-20 relative"
      >
        <div className="p4-upper-txt">
          <h1 className="m-0">
            <span
              id="p4-headertxt"
              className="text-white static md:absolute md:left-1/2 md:top-7.5 md:-translate-x-1/2 font-brittany text-[2.2rem] md:text-[3rem] whitespace-nowrap z-10 text-center block mb-2.5 md:mb-0"
            >
              {projectsData.scriptHeading || "My Works"}
            </span>
          </h1>
        </div>

        {PROJECTS.map((project) => (
          <main
            key={project.title}
            onMouseEnter={handleCardEnter}
            onMouseLeave={handleCardLeave}
            className={`pro-1 h-auto md:h-140 w-full max-w-325 rounded-[35px] flex flex-col md:flex-row items-center justify-around relative md:sticky top-0 md:top-30 border border-white/20 px-5 py-7.5 md:py-0 md:px-12.5 gap-6.25 md:gap-0 shadow-[0_20px_40px_rgba(0,0,0,0.6)] backdrop-blur-[10px] z-10 will-change-[transform,opacity]`}
            style={{ backgroundColor: bgToHex(project.bgClass) }}
          >
            <div className="pro-1-img w-full max-w-70 h-50 min-[481px]:h-62.5 md:max-w-none md:w-137.5 md:h-105 shrink-0">
              <img
                src={LOCAL_IMAGES[project.title] || project.image || ""}
                alt={project.alt}
                onMouseEnter={handleImgEnter}
                onMouseLeave={handleImgLeave}
                className="object-cover w-full h-full rounded-[20px] m-0 border border-black/15"
              />
            </div>

            <div className="pro-1-content text-[#111] font-mediasans max-w-137.5 flex flex-col items-center md:items-start text-center md:text-left gap-3.75 select-none">
              <div className="project-title-box border border-black/25 py-1.5 px-5 font-aeonik text-[#111] text-[2rem] uppercase tracking-[1px] bg-white/35 rounded-md font-bold">
                {project.title}
              </div>
              <p className="project-desc m-0 text-center md:text-left font-alan text-[1.1rem] leading-normal text-[#222] font-medium">
                {project.description}
              </p>
              <div className="project-buttons flex gap-3.75 w-full max-w-full md:max-w-[320px] mt-1.25">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-live flex-1 text-center py-3 font-aeonik text-[0.95rem] no-underline rounded-full cursor-pointer bg-white/25 backdrop-blur-md border border-black/20 text-[#111] font-bold shadow-[0_8px_32px_0_rgba(0,0,0,0.1)] transition-all duration-300 ease-out hover:bg-white/50 hover:border-black/40 hover:-translate-y-1 hover:shadow-[0_12px_40px_0_rgba(0,0,0,0.2)]"
                >
                  Live Demo
                </a>
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-repo flex-1 text-center py-3 font-aeonik text-[0.95rem] no-underline rounded-full cursor-pointer bg-white/25 backdrop-blur-md border border-black/20 text-[#111] font-bold shadow-[0_8px_32px_0_rgba(0,0,0,0.1)] transition-all duration-300 ease-out hover:bg-white/50 hover:border-black/40 hover:-translate-y-1 hover:shadow-[0_12px_40px_0_rgba(0,0,0,0.2)]"
                >
                  GitHub Repo
                </a>
              </div>
              <div className="project-tech-icons flex items-center justify-center md:justify-start gap-[1.2rem] mt-1.25">
                {project.techIcons.map((icon, idx) =>
                  icon.type === "icon" ? (
                    <i
                      key={idx}
                      className={`${icon.className} text-[2rem] text-[#111]`}
                    />
                  ) : (
                    <img
                      key={idx}
                      src={icon.src}
                      alt={icon.alt}
                      className="w-8 h-8 object-contain"
                    />
                  )
                )}
              </div>
            </div>
          </main>
        ))}
      </div>
    </>
  );
}
