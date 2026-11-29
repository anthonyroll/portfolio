import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import ProjectCard from "@/components/Projects/ProjectCard";
import { HeroProfile } from "@/components/Route/Elevation";
import { Press } from "@/components/Route/Reveal";
import { Button } from "@/components/ui/button";
import getProjects from "@/datas/projects";
import { getLocalizedPathname, hasLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getPageAlternates } from "@/lib/i18n/metadata";

interface PageProps {
    params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: PageProps) {
    const { lang } = await params;
    return getPageAlternates(lang, "/");
}

export default async function Page({ params }: PageProps) {
    const { lang } = await params;

    if (!hasLocale(lang)) {
        notFound();
    }

    const { home, nav, projects } = getDictionary(lang);
    const projectSummaries: Partial<Record<number, string>> = home.projectSummaries;
    const featuredProjects = getProjects(lang).filter(({ id }) => id === 6 || id === 1 || id === 3);

    return (
        <>
            <section className="route-hero grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-3 pt-5 pb-4 md:items-end md:gap-x-12 md:gap-y-3 md:pt-16 md:pb-8">
                <h1 className="text-4xl leading-[1.05] font-bold tracking-tight md:text-[3.25rem]">Anthony Rolland</h1>
                <Image
                    src="/me.jpg"
                    alt={home.portraitAlt}
                    width={224}
                    height={248}
                    sizes="(min-width: 768px) 224px, 88px"
                    className="col-start-2 row-start-1 h-24 w-22 rounded-lg object-cover md:row-span-2 md:h-62 md:w-56"
                    preload
                />
                <div className="col-span-2 max-w-[68ch] md:col-span-1 md:row-start-2 md:self-start">
                    <p className="w-fit text-xl/7 font-semibold tracking-tight text-pretty md:text-2xl/8">{home.headline}</p>
                    <p className="mt-2 text-accent w-fit text-xl/7 font-semibold tracking-tight text-pretty md:text-2xl/8">{home.internshipCallout}</p>
                    <p className="mt-3 max-w-[60ch] text-base leading-[1.625] text-muted-foreground">{home.agenticDevelopment}</p>
                    <div className="mt-4 flex flex-wrap gap-3">
                        <Press>
                            <Button asChild className="h-11 shadow-none">
                                <Link href={getLocalizedPathname(lang, "/contact")}>{nav.contact}</Link>
                            </Button>
                        </Press>
                        <Press>
                            <Button asChild variant="outline" className="h-11 shadow-none hover:bg-card hover:text-foreground">
                                <a href="/cv.pdf">{nav.resume}</a>
                            </Button>
                        </Press>
                    </div>
                </div>
            </section>
            <HeroProfile />
            <section aria-labelledby="featured-work" className="pt-8 pb-12 md:pb-16">
                <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                    <h2 id="featured-work" className="text-2xl font-semibold tracking-tight md:text-[1.75rem]">
                        {home.featuredTitle}
                    </h2>
                    <Link
                        href={getLocalizedPathname(lang, "/projects")}
                        className="inline-flex min-h-11 items-center text-sm font-medium text-accent underline underline-offset-4 hover:no-underline"
                    >
                        {home.allProjects}
                    </Link>
                </div>
                <div className="grid gap-4 md:grid-cols-3">
                    {featuredProjects.map((project, index) => (
                        <ProjectCard key={project.id} project={project} labels={projects}
                            summary={projectSummaries[project.id] ?? project.description} index={index} />
                    ))}
                </div>
            </section>
        </>
    );
}
