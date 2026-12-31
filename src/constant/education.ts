export interface EducationItem {
    id: string;
    degree: string;
    school: string;
    url: `https://${string}`;
    period: string;
    location: string;
    note?: string;
}

export const EDUCATION = [
    {
        id: "hse",
        degree: "Master's in Computer Systems and Networks",
        school: "HSE University",
        url: "https://www.hse.ru/en/",
        period: "Expected June 2028",
        location: "Moscow, Russia",
        note: "1st year",
    },
    {
        id: "tsu",
        degree: "Bachelor's in Software Engineering",
        school: "Tomsk State University",
        url: "https://en.tsu.ru/",
        period: "2022 – 2026",
        location: "Tomsk, Russia",
        note: "GPA 4.8",
    },
] satisfies EducationItem[];
