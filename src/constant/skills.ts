import type { IconType } from "react-icons";

import {
    FaDocker,
    FaFigma,
    FaGitAlt,
    FaGithub,
    FaJava,
    FaLinux,
    FaPython,
    FaReact,
} from "react-icons/fa6";

import {
    SiAstro,
    SiDotnet,
    SiJetpackcompose,
    SiKotlin,
    SiKtor,
    SiPandas,
    SiScikitlearn,
    SiSpringboot,
    SiTailwindcss,
    SiTypescript,
} from "react-icons/si";

import { BiLogoPostgresql } from "react-icons/bi";
import { TbBrandCSharp } from "react-icons/tb";

interface Skill {
    title: string;
    icon: IconType;
    color?: string;
}

interface SkillCategory {
    title: string;
    skills: Skill[];
}

export const SKILLS = [
    {
        title: "Languages",
        skills: [
            { title: "Kotlin", icon: SiKotlin, color: "#7F52FF" },
            { title: "Java", icon: FaJava, color: "#E76F00" },
            { title: "TypeScript", icon: SiTypescript, color: "#3178C6" },
            { title: "C#", icon: TbBrandCSharp, color: "#9B4F96" },
            { title: "Python", icon: FaPython, color: "#3776AB" },
        ],
    },
    {
        title: "Frameworks & Technologies",
        skills: [
            { title: "Jetpack Compose", icon: SiJetpackcompose, color: "#4285F4" },
            { title: "Spring Boot", icon: SiSpringboot, color: "#6DB33F" },
            { title: "Ktor", icon: SiKtor, color: "#C757BC" },
            { title: ".NET", icon: SiDotnet, color: "#512BD4" },
            { title: "React", icon: FaReact, color: "#61DAFB" },
            { title: "Astro", icon: SiAstro, color: "#FF5D01" },
            { title: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
        ],
    },
    {
        title: "Tools & Data",
        skills: [
            { title: "Git", icon: FaGitAlt, color: "#F05032" },
            { title: "GitHub", icon: FaGithub, color: "#181717" },
            { title: "Figma", icon: FaFigma, color: "#F24E1E" },
            { title: "Linux", icon: FaLinux, color: "#FCC624" },
            { title: "PostgreSQL", icon: BiLogoPostgresql, color: "#4169E1" },
            { title: "Docker", icon: FaDocker, color: "#2496ED" },
            { title: "pandas", icon: SiPandas, color: "#150458" },
            { title: "scikit-learn", icon: SiScikitlearn, color: "#F7931E" },
        ],
    },
] satisfies SkillCategory[];
