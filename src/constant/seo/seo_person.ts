import { SITE_CONFIG } from "./site_config";

/**
 * Structured Personal Information & Semantic Profile
 * Work history and education live in ../experience and ../education
 */

const PROFILE = "https://github.com/Yerson-Borda";

export const SEO_PERSON = {
  name: "Yerson Borda",
  givenName: "Yerson",
  familyName: "Borda",
  alternateNames: ["Klever Yerson Borda Gutierrez", "Yerson-Borda"],
  jobTitle: "Software Engineer",
  summary:
    "Software engineer focused on Android, backend development, and scalable system design.",
  url: SITE_CONFIG.url,
  image: `${SITE_CONFIG.url}/images/social_card.png`,
  email: SITE_CONFIG.contactEmail,
  address: {
    addressLocality: "Moscow",
    addressCountry: "Russia",
  },
  alumniOf: [
    { name: "HSE University", alternateName: "Higher School of Economics" },
    { name: "Tomsk State University", alternateName: "TSU" },
  ],
  sameAs: [
    PROFILE,
    "https://www.linkedin.com/in/yerson-borda/",
    "https://orcid.org/0009-0008-0407-445X",
  ],
  knowsAbout: [
    "Android Development",
    "Kotlin & Jetpack Compose",
    "Java & Spring Boot",
    "Ktor",
    ".NET & C#",
    "TypeScript & React",
    "Python Data Analysis",
    "PostgreSQL",
    "Docker",
    "REST APIs",
  ],
  certifications: [
    { name: "Meta Android Developer Professional Certificate", issuer: "Coursera" },
    { name: "IBM Java Developer Professional Certificate", issuer: "Coursera" },
    { name: "Google Agile Project Management", issuer: "Coursera" },
    { name: "Microsoft SQL Server Professional Certificate", issuer: "Coursera" },
  ],
  flagshipProjects: [
    {
      name: "Peru Public Budget Execution Analysis",
      description:
        "Classification of budget execution levels across 5,623 executing units using PCA, clustering, logistic regression and random forest.",
      technologies: ["Python", "pandas", "scikit-learn", "statsmodels", "SciPy"],
      github: PROFILE,
    },
    {
      name: "InnerFlow",
      description:
        "Self-monitoring system for emotional well-being: Android app and Spring Boot backend, built as a bachelor's thesis.",
      technologies: ["Kotlin", "Jetpack Compose", "Java", "Spring Boot", "PostgreSQL"],
      github: PROFILE,
    },
    {
      name: "TaskTrek",
      description: "Productivity app with a Kotlin Android client and a Ktor backend.",
      technologies: ["Kotlin", "Ktor", "Exposed", "PostgreSQL", "Docker"],
      github: PROFILE,
    },
    {
      name: "Arrow VPN",
      description: "Android VPN app with server latency checks and a kill switch.",
      technologies: ["Kotlin", "Jetpack Compose"],
      github: PROFILE,
    },
    {
      name: "Scare Me",
      description: "Halloween-themed Android app for finding events and friends.",
      technologies: ["Kotlin", "Jetpack Compose", "MVVM"],
      github: PROFILE,
    },
    {
      name: "QuickBite",
      description: "Backend API for a restaurant food delivery mobile app.",
      technologies: ["REST API"],
      github: PROFILE,
    },
  ],
};
