import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCursor } from "../context/CursorContext";
import aboutImg from "../assets/photos/2.png";

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const { expandCursor, resetCursor } = useCursor();
  const titleSectionRef = useRef(null);
  const aboutSectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".left-bg", {
        scaleX: 1,
        scrollTrigger: {
          trigger: titleSectionRef.current,
          start: "top top",
          end: "+=100%",
          pin: true,
          scrub: true,
        },
      });

      const page2Timeline = gsap.timeline({
        scrollTrigger: {
          trigger: aboutSectionRef.current,
          start: "top 60%",
          end: "bottom 80%",
          scrub: 2,
        },
      });

      page2Timeline
        .from(".img-page2", {
          scale: 1.15,
          opacity: 0,
        })
        .from(
          ".text-content p",
          {
            y: 40,
            opacity: 0,
            stagger: 0.3,
          },
          "-=0.5",
        );

      gsap.from("#style-upper-about", {
        y: 30,
        opacity: 0,
        filter: "blur(12px)",
        scale: 0.95,
        duration: 1.5,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".p2-upper-txt",
          start: "top 85%",
          toggleActions: "play none none reverse",
          scrub: true,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      <div
        ref={titleSectionRef}
        id="p2-title"
        onMouseEnter={() => expandCursor(2)}
        onMouseLeave={resetCursor}
        className="page-2-title h-screen w-full flex items-center justify-center relative overflow-hidden"
        style={{
          background:
            "linear-gradient(45deg, #fff2f2, #a9b5df, #7886c7, #2d336b)",
        }}
      >
        <div className="left-bg absolute top-0 left-0 w-full h-full bg-white origin-left scale-x-0 z-1" />
        <div className="aboutDiv relative z-2">
          <h1 className="text-[3.2rem] min-[481px]:text-[4.5rem] md:text-[15rem] font-mediasans tracking-[2px] md:tracking-[3px] text-[#0a192f] text-center px-4 md:px-0 leading-none">
            About Me
          </h1>
        </div>
      </div>

      <div
        ref={aboutSectionRef}
        id="p2"
        className="page-2 w-full h-auto md:h-full bg-[#0b0b0b] py-12 px-5 md:py-0 md:px-12.5 flex items-center justify-center gap-10 md:gap-12.5"
      >
        <main className="w-full h-auto md:h-full rounded-[30px] bg-linear-to-r from-[#1a1a1a] to-[#1a1a1a] flex flex-col md:flex-row items-center justify-around relative px-5 py-7.5 md:p-0 gap-6.25 md:gap-0">
          <div
            onMouseEnter={() => expandCursor(2)}
            onMouseLeave={resetCursor}
            className="img-page2 w-full max-w-70 h-62.5 md:max-w-none md:w-125 md:h-150 shrink-0"
          >
            <img
              src={aboutImg}
              alt="Soham Parmar"
              className="object-cover w-full h-full rounded-[20px] m-0"
            />
          </div>

          <div className="p2-upper-txt static md:absolute md:left-1/2 md:top-[8%] md:-translate-x-1/2 z-10 text-center mb-2.5 md:mb-0">
            <h1 className="text-white font-brittany text-[2.2rem] md:text-[3rem] whitespace-nowrap">
              <span id="style-upper-about">About Me</span>
            </h1>
          </div>

          <div className="text-content text-white font-mediasans max-w-150 select-none">
            <p className="about-text m-0 text-center font-alan text-[1.1rem] md:text-[1.3rem] leading-[1.6]">
              I&apos;m Soham Parmar, a passionate Frontend Developer and B.Tech
              CSE student focused on creating engaging, responsive, and visually
              compelling digital experiences. With a strong sense of layout,
              modern design, and clean code, I love experimenting with
              animations—using tools like GSAP—and creative UI to make websites
              truly come alive.
              <br />
              <br />I bring consistency, creativity, and a detail-oriented
              approach to every project, transforming complex ideas into
              impactful websites that capture attention and connect with the
              audience. Constantly exploring new technologies, I am dedicated to
              continuous learning and delivering modern, memorable web
              experiences that stand out.
            </p>
          </div>
        </main>
      </div>
    </>
  );
}
