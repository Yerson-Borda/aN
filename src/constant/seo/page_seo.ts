import type { PageSeoConfig } from "./types";

/**
 * Page SEO Configurations
 * Click-worthy titles, 150-160 character meta descriptions, targeted keywords, and canonical paths.
 */

export const PAGE_SEO: Record<string, PageSeoConfig> = {
  home: {
    title: "Yerson Borda - Software Engineer",
    absoluteTitle: true,
    description: "Software engineer focused on Android, backend, and scalable system design with Kotlin, Java, Spring Boot, and Python.",
    path: "/",
    keywords: [
      "Yerson Borda",
      "Software Engineer",
      "Android Developer",
      "Kotlin Developer",
      "Backend Developer",
      "Software Engineer Portfolio",
    ],
    ogType: "profile",
    category: "Portfolio",
  },
  projects: {
    title: "Projects",
    description: "Android, backend, and data analysis projects by Yerson Borda, including InnerFlow and TaskTrek.",
    path: "/projects",
    keywords: [
      "Yerson Borda Projects",
      "InnerFlow",
      "TaskTrek",
      "Arrow VPN",
      "Android Projects",
      "Backend Projects",
    ],
    category: "Software Development",
  },
  blogs: {
    title: "Engineering Articles & Insights",
    description: "Articles on Android, backend development, and software engineering.",
    path: "/blogs",
    keywords: [
      "Yerson Borda Blog",
      "Android Development",
      "Kotlin",
      "Backend Architecture",
      "Developer Blog",
    ],
    category: "Technology",
  },
  contact: {
    title: "Contact & Collaboration",
    description: "Get in touch with Yerson Borda about software engineering roles and collaboration.",
    path: "/contact",
    keywords: [
      "Contact Yerson Borda",
      "Android Developer",
      "Backend Developer",
      "Software Engineer Contact",
    ],
    category: "Contact",
  },
  resume: {
    title: "Resume & Professional Background",
    description: "Resume of Yerson Borda, software engineer and HSE University master's student. Experience, education, skills, and projects.",
    path: "/resume",
    keywords: [
      "Yerson Borda Resume",
      "Yerson Borda CV",
      "Software Engineer Resume",
      "Android Developer CV",
      "HSE University",
      "Tomsk State University",
    ],
    ogType: "profile",
    category: "Resume",
  },
  license: {
    title: "Open Source License (MIT)",
    description:
      "MIT License terms and open-source software copyright permissions for repositories and software packages published by Yerson Borda.",
    path: "/license",
    keywords: [
      "MIT License",
      "Open Source Software License",
      "Yerson Borda GitHub License",
      "Software Copyright",
    ],
    category: "Legal",
  },
  privacy: {
    title: "Privacy Policy",
    description:
      "Privacy policy covering data minimization, zero telemetry, and third-party infrastructure use across Yerson Borda projects.",
    path: "/privacy",
    keywords: [
      "Privacy Policy",
      "Data Protection",
      "Yerson Borda Privacy",
      "Data Minimization",
    ],
    category: "Legal",
  },
  terms: {
    title: "Terms of Service",
    description:
      "Terms of Service governing the use of hosted web projects, software demos, and experimental tools created and maintained by Yerson Borda.",
    path: "/terms",
    keywords: [
      "Terms of Service",
      "Legal Terms",
      "Software Terms of Use",
      "Yerson Borda Terms",
    ],
    category: "Legal",
  },
};
