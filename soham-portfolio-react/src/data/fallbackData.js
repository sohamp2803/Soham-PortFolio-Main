export const FALLBACK = {
  nav: {
    navLinks: [
      { label: "About Me", href: "#p2" },
      { label: "Skills", href: "#p3" },
      { label: "Projects", href: "#p4" },
    ],
    mobileLinks: [
      { id: "mobile-about", label: "About Me", target: "#p2" },
      { id: "mobile-skills", label: "Skills", target: "#p3" },
      { id: "mobile-projects", label: "Projects", target: "#p4" },
      { id: "mobile-contact", label: "Contact me", target: "#p5" },
    ],
    logoFirst: "SOHAM",
    logoLast: "PARMAR",
    ctaText: "Get in Touch",
  },
  hero: { bigText: "PORTFOLIO", scriptFirst: "Web", scriptLast: "Developer" },
  marquee: {
    items: [
      "FRONT-END DEVELOPER",
      "WEB DEVELOPER",
      "UI/UX DESIGNER",
      "FRONT-END DEVELOPER",
      "WEB DEVELOPER",
      "UI/UX DESIGNER",
    ],
  },
  about: { image: "" },
  devIcons: {
    icons: [
      { type: "icon", className: "devicon-html5-plain-wordmark colored" },
      { type: "icon", className: "devicon-css3-plain-wordmark colored" },
      { type: "icon", className: "devicon-javascript-plain colored" },
      { type: "icon", className: "devicon-git-plain-wordmark colored" },
      {
        type: "icon",
        className: "devicon-github-original-wordmark text-white",
      },
      {
        type: "img",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg",
        alt: "vite",
      },
    ],
  },
  skills: {
    categories: [
      {
        title: "Frontend Development",
        items: [
          "HTML5 & CSS3 Architecture",
          "JavaScript (ES6+)",
          "Responsive Web Design",
          "DOM Manipulation",
        ],
      },
      {
        title: "Animation & UI/UX",
        items: [
          "GSAP & ScrollTrigger",
          "Smooth Scroll & Preloaders",
          "Tailwind / Custom CSS",
          "Interactive UI Elements",
        ],
      },
      {
        title: "Tools & Databases",
        items: [
          "Git & GitHub",
          "Vite & Modern Bundlers",
          "NoSQL / Databases",
          "Vercel Deployment",
        ],
      },
    ],
  },
  projects: { items: [] },
  contact: { items: [] },
  social: { links: [] },
};

export const getContent = (content, key, fallbackKey = key) =>
  content?.[key] ?? FALLBACK[fallbackKey] ?? {};
