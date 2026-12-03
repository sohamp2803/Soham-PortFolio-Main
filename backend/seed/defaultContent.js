// Default portfolio content — mirrors the original static data in the frontend.
export default [
  {
    key: "nav",
    data: {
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
  },
  {
    key: "hero",
    data: {
      bigText: "PORTFOLIO",
      scriptFirst: "Web",
      scriptLast: "Developer",
      chibiImg: "",
    },
  },
  {
    key: "marquee",
    data: {
      items: [
        "FRONT-END DEVELOPER",
        "WEB DEVELOPER",
        "UI/UX DESIGNER",
        "FRONT-END DEVELOPER",
        "WEB DEVELOPER",
        "UI/UX DESIGNER",
      ],
    },
  },
  {
    key: "about",
    data: {
      heading: "About Me",
      scriptHeading: "About Me",
      image: "",
      text: "I'm Soham Parmar, a passionate Frontend Developer and B.Tech CSE student focused on creating engaging, responsive, and visually compelling digital experiences. With a strong sense of layout, modern design, and clean code, I love experimenting with animations—using tools like GSAP—and creative UI to make websites truly come alive.",
      text2:
        "I bring consistency, creativity, and a detail-oriented approach to every project, transforming complex ideas into impactful websites that capture attention and connect with the audience. Constantly exploring new technologies, I am dedicated to continuous learning and delivering modern, memorable web experiences that stand out.",
    },
  },
  {
    key: "devIcons",
    data: {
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
  },
  {
    key: "skills",
    data: {
      heading: "Tech & Skills",
      subHeading: "Skills & Tech Stack",
      creativeHeading: "Creative Skills",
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
  },
  {
    key: "projects",
    data: {
      heading: "Projects",
      scriptHeading: "My Works",
      items: [
        {
          title: "Pikachu Landing",
          description:
            "An interactive and playful Pikachu-themed landing page featuring vibrant animations, engaging UI elements, and a responsive design tailored for Pokémon fans.",
          image:
            "https://images.unsplash.com/photo-1607252650355-f7fd04626586?w=800&q=80",
          alt: "Pikachu Landing Page Project",
          bgClass: "bg-[#b2d959]",
          liveUrl: "https://pikachu-landing-page-ui.vercel.app/",
          repoUrl: "https://github.com/sohamp2803/Pikachu-LandingPage-UI",
          techIcons: [
            { type: "icon", className: "devicon-html5-plain colored" },
            { type: "icon", className: "devicon-css3-plain colored" },
            { type: "icon", className: "devicon-git-plain colored" },
          ],
        },
        {
          title: "AetherOS",
          description:
            "AetherOS is a modern, responsive, and feature-rich personal command center dashboard designed to help you manage your daily productivity, tasks, schedule, focus sessions, and goals all in one place.",
          image:
            "https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=800&q=80",
          alt: "AetherOS Project",
          bgClass: "bg-[#b5baff]",
          liveUrl: "https://aether-os-liart.vercel.app/",
          repoUrl: "https://github.com/sohamp2803/AetherOS",
          techIcons: [
            { type: "icon", className: "devicon-html5-plain colored" },
            { type: "icon", className: "devicon-javascript-plain colored" },
            { type: "icon", className: "devicon-git-plain colored" },
          ],
        },
        {
          title: "FinTrack Pro",
          description:
            "A powerful Personal Finance Analytics Web App that helps users track income, manage expenses, and visualize financial growth with intuitive charts, transaction breakdowns, and local storage support.",
          image:
            "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&q=80",
          alt: "FinTrack Pro Project",
          bgClass: "bg-[rgb(255,234,108)]",
          liveUrl: "https://fintract-pro-cohort3.vercel.app/",
          repoUrl: "https://github.com/sohamp2803/FintractPro-Cohort3",
          techIcons: [
            { type: "icon", className: "devicon-html5-plain colored" },
            { type: "icon", className: "devicon-javascript-plain colored" },
            { type: "icon", className: "devicon-git-plain colored" },
          ],
        },
        {
          title: "Tea Leaves Clone",
          description:
            "An elegant and responsive tea brand landing page designed to offer a soothing visual experience. Features smooth layouts, fine typography, and a clean modern aesthetic for tea lovers.",
          image:
            "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=800&q=80",
          alt: "Tea Leaves Project",
          bgClass: "bg-[#9ad872]",
          liveUrl: "https://two-leaves-tea-landing-responsive.vercel.app/",
          repoUrl:
            "https://github.com/sohamp2803/two-leaves-tea-landing-responsive",
          techIcons: [
            { type: "icon", className: "devicon-html5-plain colored" },
            { type: "icon", className: "devicon-git-plain colored" },
          ],
        },
      ],
    },
  },
  {
    key: "contact",
    data: {
      heading: "Contact",
      rightHeading: "Let's Work Together",
      items: [
        {
          label: "Phone Number",
          value: "7573022803",
          href: "tel:7573022803",
          external: false,
        },
        {
          label: "E-mail",
          value: "sparmar2803@gmail.com",
          href: "mailto:sparmar2803@gmail.com",
          external: false,
        },
        {
          label: "Social Media",
          value: "linkedin.com/in/sohamparmar28",
          href: "https://www.linkedin.com/in/sohamparmar28",
          external: true,
        },
        {
          label: "Address",
          value: "Vrundavan Nagar Laskana, Surat, Gujarat",
          href: "https://maps.app.goo.gl/pgkYvXUX8p3tSHqb7?g_st=ac",
          external: true,
        },
      ],
    },
  },
  {
    key: "social",
    data: {
      links: [
        {
          type: "icon",
          className: "devicon-linkedin-plain",
          href: "https://www.linkedin.com/in/sohamparmar28",
          external: true,
          label: "LinkedIn",
        },
        {
          type: "icon",
          className: "devicon-github-original",
          href: "https://github.com/sohamp2803",
          external: true,
          label: "GitHub",
        },
        {
          type: "material",
          iconName: "mail",
          href: "mailto:sparmar2803@gmail.com",
          external: false,
          label: "Email",
        },
      ],
    },
  },
];
