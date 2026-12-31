import type { SanityProject } from "@/types/project";

/**
 * Shown while Sanity has no projects. As soon as you publish projects in the
 * Studio (turn on "Featured" for the home page), those replace this list.
 */

const GITHUB = "https://github.com/Yerson-Borda";

export const LOCAL_PROJECTS: SanityProject[] = [
    {
        _id: "local-tasktrek",
        title: "TaskTrek",
        slug: "tasktrek",
        description: "Productivity app with a Kotlin and Jetpack Compose Android client and a Ktor backend with PostgreSQL and JWT sign-in.",
        image: "/projects/tasktrek.png",
        github: `${GITHUB}/TaskTrek-BE`,
        type: "app",
        status: "completed",
        technologies: ["Kotlin", "Ktor", "PostgreSQL", "Jetpack Compose"],
        featured: true,
    },
    {
        _id: "local-scare-me",
        title: "Scare Me",
        slug: "scare-me",
        description: "Halloween-themed Android app for finding friends and events, with swipe matching and posts.",
        image: "/projects/scareme.png",
        github: `${GITHUB}/ScareMe`,
        type: "app",
        status: "completed",
        technologies: ["Kotlin", "Jetpack Compose", "MVVM", "REST API"],
        featured: true,
    },
    {
        _id: "local-quickbite",
        title: "QuickBite API",
        slug: "quickbite",
        description: "Backend for a food delivery mobile app: browse the menu, customize orders and track delivery.",
        image: "/projects/quickbite.png",
        github: `${GITHUB}/QuickBiteAPI`,
        type: "other",
        status: "completed",
        technologies: ["C#", ".NET", "REST API"],
        featured: true,
    },
    {
        _id: "local-spacex-launches",
        title: "SpaceX Launches",
        slug: "spacex-launches",
        description: "Web app showing the latest SpaceX launches, rockets, recoveries and reasons for failures.",
        image: "/projects/spacex.jpg",
        github: `${GITHUB}/SpaceX-Launches`,
        type: "other",
        status: "completed",
        technologies: ["Astro", "SpaceX API"],
        featured: true,
    },
];
