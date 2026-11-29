import ProjectCard from "@/components/Projects/ProjectCard";
import Reveal from "@/components/Route/Reveal";
import getProjects from "@/datas/projects";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

export default function ProjectsSection({ locale }: { locale: Locale }) {
    const { projects } = getDictionary(locale);

    return (
        <section id="projects" tabIndex={-1} aria-labelledby="projects-title" className="border-t border-border py-10 md:py-16">
            <Reveal><h2 id="projects-title" className="mb-5 text-3xl font-bold tracking-tight md:mb-8 md:text-4xl">{projects.title}</h2></Reveal>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {getProjects(locale).map((project, index) => (
                    <ProjectCard key={project.id} project={project} labels={projects} index={index} />
                ))}
            </div>
        </section>
    );
}
