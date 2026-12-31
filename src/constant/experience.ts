type Url = `http://${string}` | `https://${string}`;

type DateRange = {
    month: string;
    year: string;
};

type ExperienceType =
    | "full-time"
    | "part-time"
    | "internship"
    | "contract"
    | "freelance"
    | "other";

type CompanyData = {
    name: string;
    url?: Url;
    linkedin?: Url;
};

interface ExperienceItemBase {
    id: string;
    title: string;
    company: CompanyData;
    type?: ExperienceType;
    location?: string;
    startDate: DateRange;
    responsibilities: string[];
    stack: string[];
}

interface CurrentExperience extends ExperienceItemBase {
    present: true;
    endDate?: never;
}

interface PastExperience extends ExperienceItemBase {
    present: false;
    endDate: DateRange;
}

export type ExperienceItem = CurrentExperience | PastExperience;

export const EXPERIENCE: ExperienceItem[] = [
    {
        id: "1",
        title: "Android Developer",
        company: { name: "Arrow VPN" },
        startDate: { month: "Dec", year: "2025" },
        endDate: { month: "Jun", year: "2026" },
        present: false,
        responsibilities: [
            "Built the Arrow VPN Android app with Kotlin and Jetpack Compose (Material 3), using a ViewModel, StateFlow and SharedFlow architecture.",
            "Implemented sign-in and session handling through a custom HTTP client, plus data caching with a cache-first, then server-sync strategy at launch.",
            "Implemented server selection with latency checks, timing a socket connection to the host and port from the VLESS configuration.",
            "Developed app settings including auto-connect and a kill switch that blocks manual disconnection and reconnects after an unexpected VPN stop.",
            "Prepared the VPN foreground-service skeleton and system permission requests for later server-side integration.",
        ],
        stack: ["Kotlin", "Jetpack Compose", "Material 3", "StateFlow", "VPN"],
    },
    {
        id: "2",
        title: "Software Engineer",
        company: { name: "3 Balcones Hostel" },
        location: "Ayacucho, Peru",
        startDate: { month: "Oct", year: "2025" },
        endDate: { month: "Dec", year: "2025" },
        present: false,
        responsibilities: [
            "Developed a desktop app and a mobile app for hostel management that work as a single system.",
            "Implemented booking management, customer records, and room and service administration.",
            "Kept data synchronized between the mobile and desktop apps.",
            "Took part in every stage, from requirements analysis and design to implementation and testing.",
        ],
        stack: ["Desktop", "Mobile", "Data Sync"],
    },
    {
        id: "3",
        title: "Software Engineer Intern",
        company: { name: "Tomsk State University", url: "https://en.tsu.ru/" },
        type: "internship",
        location: "Tomsk, Russia",
        startDate: { month: "Jan", year: "2024" },
        endDate: { month: "Jun", year: "2024" },
        present: false,
        responsibilities: [
            "Developed a .NET REST API for a food delivery web app, covering endpoint design, business logic and database integration.",
            "Designed and built the ScareMe Android app with Kotlin and Jetpack Compose, following the MVVM pattern.",
            "Led a team of 4 building a scalable web and mobile application.",
            "Helped design the application architecture, assign tasks and coordinate teamwork.",
            "Ran code reviews and joined 50+ pair programming sessions, improving code quality and collaboration.",
            "Gained hands-on experience with team development, Agile practices and Git repositories.",
        ],
        stack: [".NET", "REST API", "Kotlin", "Jetpack Compose", "MVVM", "Git"],
    },
];
