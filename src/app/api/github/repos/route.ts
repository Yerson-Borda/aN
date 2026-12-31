import { NextResponse } from "next/server";
import { SOCIALS } from "@/constant";

export interface GitHubRepo {
    id: number;
    name: string;
    full_name: string;
    html_url: string;
    description: string | null;
    stargazers_count: number;
    forks_count: number;
    language: string | null;
    updated_at: string;
    fork: boolean;
}

// Shown when the GitHub API is unavailable
const FALLBACK_REPOS: GitHubRepo[] = [];

export async function GET() {
    try {
        const githubSocial = SOCIALS.find((s) => s.name.toLowerCase() === "github");
        const username = githubSocial?.handle || "Yerson-Borda";

        const response = await fetch(
            `https://api.github.com/users/${username}/repos?sort=updated&per_page=100`,
            {
                headers: {
                    Accept: "application/vnd.github.v3+json",
                    "User-Agent": "portfolio-app",
                },
                next: {
                    revalidate: 3600, // ISR cache for 1 hour
                },
            }
        );

        if (!response.ok) {
            console.warn(`GitHub API error: ${response.status}. Using fallback repos.`);
            return NextResponse.json(FALLBACK_REPOS);
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
            return NextResponse.json(FALLBACK_REPOS);
        }

        interface GitHubApiItem {
            id: number;
            name: string;
            full_name: string;
            html_url: string;
            description: string | null;
            stargazers_count?: number;
            forks_count?: number;
            language: string | null;
            updated_at: string;
            fork?: boolean;
        }

        const repos: GitHubRepo[] = data
            .filter(
                (item): item is GitHubApiItem =>
                    Boolean(item && typeof item === "object" && typeof item.id === "number" && typeof item.name === "string")
            )
            .map((item) => ({
                id: item.id,
                name: item.name,
                full_name: item.full_name || item.name,
                html_url: item.html_url || `https://github.com/${username}/${item.name}`,
                description: typeof item.description === "string" ? item.description : null,
                stargazers_count: typeof item.stargazers_count === "number" ? item.stargazers_count : 0,
                forks_count: typeof item.forks_count === "number" ? item.forks_count : 0,
                language: typeof item.language === "string" ? item.language : null,
                updated_at: typeof item.updated_at === "string" ? item.updated_at : new Date().toISOString(),
                fork: Boolean(item.fork),
            }));

        return NextResponse.json(repos);
    } catch (error) {
        console.error("Failed to fetch GitHub repos:", error);
        return NextResponse.json(FALLBACK_REPOS);
    }
}
