import { notFound } from "next/navigation";

import ProjectCard from "@/components/Projects/ProjectCard";
import getProjects from "@/datas/projects";
import { hasLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getPageAlternates } from "@/lib/i18n/metadata";

interface PageProps {
    params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: PageProps) {
    const { lang } = await params;
    if (!hasLocale(lang)) {
        notFound();
    }

    const { projects } = getDictionary(lang);
    return {
        ...getPageAlternates(lang, "/projects"),
        title: projects.title,
        description: projects.description,
    };
}

export default async function Page({ params }: PageProps) {
    const { lang } = await params;

    if (!hasLocale(lang)) {
        notFound();
    }

    const { projects } = getDictionary(lang);

    return (
        <section className="py-8 md:py-12">
            <h1 className="mb-6 text-4xl font-bold tracking-tight md:mb-8">{projects.title}</h1>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {getProjects(lang).map((project, index) => (
                    <ProjectCard key={project.id} project={project} labels={projects} index={index} />
                ))}
            </div>
        </section>
    );
}
