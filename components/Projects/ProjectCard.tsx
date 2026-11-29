import Image from "next/image";
import { readFileSync } from "node:fs";
import { join } from "node:path";

import ProjectTags from "@/components/Projects/ProjectTags";
import Reveal, { Press } from "@/components/Route/Reveal";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import type Project from "@/datas/interfaces/projects";
import type { Dictionary } from "@/lib/i18n/dictionaries";

const ragArtworkPath = "/projects/6/rag-api.svg";
// Paint the small, repository-owned lead illustration with the server HTML.
const ragArtwork = readFileSync(join(process.cwd(), "public", ragArtworkPath), "utf8");

interface ProjectCardProps {
    project: Project;
    labels: Dictionary["projects"];
    index: number;
}

export default function ProjectCard({ project, labels, index }: ProjectCardProps) {
    return (
        <Reveal fadeOnly index={index % 3} immediate={index === 0} className="min-w-0 motion-reduce:opacity-100!">
            <Card className="flex h-full flex-col overflow-hidden rounded-lg border-border bg-card shadow-none">
                <div className="relative aspect-video border-b border-border">
                    {project.image === ragArtworkPath ? (
                        <div aria-hidden="true" className="absolute inset-0 [&>svg]:block [&>svg]:size-full"
                            dangerouslySetInnerHTML={{ __html: ragArtwork }} />
                    ) : (
                        <Image src={project.image} alt="" fill
                            sizes="(min-width: 1100px) 330px, (min-width: 960px) 32vw, (min-width: 640px) 48vw, 92vw"
                            className="object-contain" />
                    )}
                </div>
                <CardHeader className="gap-2 space-y-0 p-4 pb-2 md:px-6 md:pt-6">
                    <span className="font-mono text-label text-muted-foreground">
                        {labels.stage.replace("{number}", String(project.stage).padStart(2, "0"))}
                    </span>
                    <h3 className="text-xl leading-tight font-semibold">{project.title}</h3>
                    {project.status && (
                        <p className="font-mono text-label text-accent">{labels.statuses[project.status]}</p>
                    )}
                </CardHeader>
                <CardContent className="flex-1 px-4 pb-2 md:px-6">
                    <p className="text-muted-foreground">{project.description}</p>
                    <ProjectTags tags={project.tags} />
                </CardContent>
                <CardFooter className="px-4 pb-3 md:px-6 md:pb-4">
                    <Press>
                        <a href={project.githubUrl} aria-label={labels.sourceLabel.replace("{project}", project.title)}
                            className="inline-flex min-h-11 min-w-11 items-center text-sm font-medium text-accent underline underline-offset-4 hover:no-underline">
                            {labels.cta}
                        </a>
                    </Press>
                </CardFooter>
            </Card>
        </Reveal>
    );
}
