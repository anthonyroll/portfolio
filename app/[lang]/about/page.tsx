import { notFound } from "next/navigation";

import Timeline from "@/components/About/Timeline";
import Reveal from "@/components/Route/Reveal";
import { Card } from "@/components/ui/card";
import SkillsGrid from "@/components/About/SkillsGrid";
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

    const { about } = getDictionary(lang);
    return {
        ...getPageAlternates(lang, "/about"),
        title: about.title,
        description: about.description,
    };
}

export default async function Page({ params }: PageProps) {
    const { lang } = await params;

    if (!hasLocale(lang)) {
        notFound();
    }

    const { about } = getDictionary(lang);

    return (
        <div className="py-8 md:py-12">
            <h1 className="mb-4 text-4xl font-bold tracking-tight md:mb-6">{about.title}</h1>
            <p className="max-w-[68ch] text-muted-foreground">{about.introduction}</p>
            <section aria-labelledby="agentic-development" className="mt-8 md:mt-12">
                <h2 id="agentic-development" className="text-2xl font-semibold tracking-tight md:text-[1.75rem]">
                    {about.workflowTitle}
                </h2>
                <div className="mt-4 flex max-w-[68ch] flex-col gap-4 text-muted-foreground">
                    <p>{about.workflow}</p>
                    <p>{about.workflowReview}</p>
                </div>
            </section>
            <section aria-labelledby="experience" className="mt-8 md:mt-12">
                <h2 id="experience" className="text-2xl font-semibold tracking-tight md:text-[1.75rem]">
                    {about.experienceTitle}
                </h2>
                <Timeline about={about} />
            </section>
            <section aria-labelledby="events" className="mt-8 md:mt-12">
                <h2 id="events" className="mb-4 text-2xl font-semibold tracking-tight md:text-[1.75rem]">
                    {about.eventsTitle}
                </h2>
                <ul role="list" className="grid gap-4 md:grid-cols-2">
                    {about.events.map((event, index) => (
                        <li key={event.name}>
                            <Reveal index={index} className="h-full">
                                <Card className="h-full rounded-lg border-border p-4 shadow-none md:p-6">
                                    <h3 className="text-xl font-semibold leading-tight">{event.name}</h3>
                                    <p className="mt-2 font-mono text-label text-muted-foreground">
                                        {event.date} · {event.place} · {event.role}
                                    </p>
                                    <p className="mt-3">{event.text}</p>
                                </Card>
                            </Reveal>
                        </li>
                    ))}
                </ul>
            </section>
            <Reveal className="max-w-[68ch]"><SkillsGrid locale={lang} title={about.skillsTitle} /></Reveal>
        </div>
    );
}
