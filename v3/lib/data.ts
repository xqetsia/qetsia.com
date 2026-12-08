// Site content. Edit this file to update the home page.

export const site = {
  name: "Qetsia Nkulu",
  // Short line under the name. Rewrite in your own words any time.
  tagline: "Software Engineer | Traveler | Music Aficionado",
  intro:
    "UCLA grad and engineer-product thinker. I bring a strong product mindset to software engineering and build systems that are both functional and built to last.",
  current: "Currently pursuing a MS in Computer Science at Georgia Tech.",
  outside: "Outside of tech, I enjoy traveling, taking pictures, and chasing my next musical high.",
  links: {
    github: "https://github.com/xqetsia",
    linkedin: "https://www.linkedin.com/in/qetsia/",
    cal: "https://cal.com/qetsia-nkulu-lb6jdq/30min",
    email: "qetsiankulu@gmail.com",
    resume: "https://drive.google.com/file/d/1p7GNm6jXOp-IzNCJkILEcjVQGFlb2Ice/view?usp=sharing",
  },
}

// "Recently at" card on the home page. Update when you attend something new.
export const recentlyAt = {
  name: "Silicon Valley Minerals Forum",
  location: "Stanford",
  date: "Jun 2026",
  url: "https://mineralx.stanford.edu/svmf2026",
  image: "/images/mineral-x.jpg" as string | undefined,
}

export type Experience = {
  company: string
  companyUrl: string
  logoUrl?: string // falls back to the company initial
  position: string
  period: string
  description?: string
}

export const experiences: Experience[] = [
  {
    company: "DoorDash",
    companyUrl: "https://www.doordash.com",
    logoUrl: "/images/doordash.jpeg",
    position: "Software Engineer Intern",
    period: "May 2027 - Aug 2027",
    description: "Incoming Summer 2027.",
  },
  {
    company: "Bloomberg",
    companyUrl: "https://www.bloomberg.com",
    logoUrl: "/images/bloomberg.jpeg",
    position: "ColorStack x Bloomberg Mentorship",
    period: "Oct 2026 - Oct 2026",
    description:
      "Selected for the ColorStack x Bloomberg Mentorship Program, working 1:1 with a Bloomberg engineer on technical interview prep and skill building.",
  },
  {
    company: "Shure",
    companyUrl: "https://www.shure.com/en-US",
    logoUrl: "/images/shure.jpeg",
    position: "Software Engineer Intern, iOS",
    period: "Jun 2026 - Sep 2026",
    description:
      "Re-architected a legacy media player into a modular system, decoupling 7 app modules into 3 reusable packages. Shipped a platform compatibility update for 9,000+ active users.",
  },
  {
    company: "TOKK",
    companyUrl: "https://tokk.ai",
    logoUrl: "/images/tokk.jpeg",
    position: "Software Engineer Intern, iOS",
    period: "Oct 2025 - Jan 2026",
    description:
      "Built and redesigned critical iOS systems including a custom SwiftUI authentication architecture, a modular WebSocket communication layer, an AudioPlaybackService, and a scalable MVVM onboarding experience.",
  },
  {
    company: "Nupt.AI",
    companyUrl: "https://nupt.ai/",
    logoUrl: "/images/nupt.png",
    position: "Software Engineer Intern",
    period: "Mar 2025 - Jun 2025",
    description:
      "Specced and built a production-grade CMS backend for a blogging platform, with core data models, role-based access control, and a custom rich text editor integration.",
  },
  {
    company: "UniShack",
    companyUrl: "https://www.unishack.com/",
    logoUrl: "/images/unishack.png",
    position: "UI/UX Intern",
    period: "Oct 2022 - Feb 2023",
    description:
      "Ran user research on UCLA students' housing needs and benchmarked major apartment platforms to define core UI features.",
  },
]

export type Project = {
  title: string
  description: string
  stack: string[]
  github?: string
  demo?: string
}

export const projects: Project[] = [
  {
    title: "DRC Mineral Production API",
    description:
      "REST API serving critical mineral supply chain data for the DRC, built for researchers and ESG analysts.",
    stack: ["FastAPI", "PostgreSQL", "SQLAlchemy", "pytest"],
    github: "https://github.com/xqetsia/drc-minerals-api",
    demo: "https://drc-minerals-api.onrender.com/docs",
  },
  {
    title: "OMSCS Radar",
    description:
      "Chrome extension that shows community ratings, difficulty, and workload data directly on the OMSCS course catalog.",
    stack: ["FastAPI", "PostgreSQL", "TypeScript", "Docker"],
    github: "https://github.com/xqetsia/omscs-radar",
    demo: "https://chromewebstore.google.com/detail/bgiiadolikpdpnfghgiafjjfnedfhfbe",
  },
  {
    title: "Gemini Student Build Hackathon",
    description:
      "AI web app built in 3 hours at a Google-sponsored hackathon. Turns used car listings into deal-score and red-flag reports with the Gemini API.",
    stack: ["Python", "Flask", "JavaScript", "Gemini API"],
    github: "https://github.com/xqetsia/car-listing-inspector",
    demo: "https://www.loom.com/share/cca93ea468be4099bff292bb781eaf2e",
  },
  {
    title: "VoiceOrb",
    description: "Animated SwiftUI orb with idle, listening, and talking states, inspired by agentic AI interfaces.",
    stack: ["Swift", "SwiftUI"],
    github: "https://github.com/qetsiankulu/VoiceOrb",
    demo: "https://www.loom.com/share/7337f9cf5d9c4542b31d6a89e0994b3e",
  },
]
