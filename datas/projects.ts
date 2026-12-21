import type Project from "@/datas/interfaces/projects";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary, type Dictionary } from "@/lib/i18n/dictionaries";

interface ProjectRecord extends Omit<Project, "description" | "stage"> {
    descriptionKey: keyof Dictionary["projects"]["descriptions"];
}

const projects: ProjectRecord[] = [
    {
        id: 6,
        title: "RAG API",
        descriptionKey: "rag",
        status: "inProgress",
        image: "/projects/6/rag-api.svg",
        tags: ["Java", "Spring Boot", "PostgreSQL", "pgvector", "Ollama"],
        githubUrl: "https://github.com/anthonyroll/rag-spring",
    },
    {
        id: 7,
        title: "AgentReplay",
        descriptionKey: "agentReplay",
        image: "/projects/7/agent-replay.svg",
        tags: ["Rust", "gpui-kit", "SQLite"],
        githubUrl: "https://github.com/anthonyroll/agent-replay",
    },
    {
        id: 1,
        title: "API PicIt",
        descriptionKey: "picitApi",
        image: "/projects/1/picit.png",
        tags: ["Java", "Spring Boot", "MongoDB", "Neo4j", "Docker"],
        githubUrl: "https://github.com/anthonyroll/picit-api",
    },
];

export default function getProjects(locale: Locale): Project[] {
    const { descriptions } = getDictionary(locale).projects;
    return projects.map(({ descriptionKey, ...project }, index) => ({
        ...project,
        stage: index + 1,
        description: descriptions[descriptionKey],
    }));
}
