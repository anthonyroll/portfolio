import Image from "next/image";

import SkillsGrid from "@/components/About/SkillsGrid";
import Timeline from "@/components/About/Timeline";
import Reveal from "@/components/Route/Reveal";
import { Card } from "@/components/ui/card";
import { interestLinks } from "@/datas/links";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { cn } from "@/lib/utils";

export default function AboutSection({ locale }: { locale: Locale }) {
    const { about } = getDictionary(locale);

    return (
        <section id="about" tabIndex={-1} aria-labelledby="about-title" className="border-t border-border py-10 md:py-16">
            <Reveal><h2 id="about-title" className="mb-5 text-3xl font-bold tracking-tight md:mb-8 md:text-4xl">{about.title}</h2></Reveal>
            <p className="max-w-[60ch] text-muted-foreground">{about.introduction}</p>
            <section aria-labelledby="agentic-development" className="mt-8 md:mt-12">
                <h3 id="agentic-development" className="text-2xl font-semibold tracking-tight md:text-[1.75rem]">
                    {about.workflowTitle}
                </h3>
                <div className="mt-4 flex max-w-[60ch] flex-col gap-4 text-muted-foreground">
                    <p>{about.workflow}</p>
                    <p>{about.workflowReview}</p>
                </div>
            </section>
            <section aria-labelledby="experience" className="mt-8 md:mt-12">
                <h3 id="experience" className="text-2xl font-semibold tracking-tight md:text-[1.75rem]">
                    {about.experienceTitle}
                </h3>
                <Reveal><Timeline about={about} /></Reveal>
            </section>
            <section aria-labelledby="events" className="mt-8 md:mt-12">
                <h3 id="events" className="mb-4 text-2xl font-semibold tracking-tight md:text-[1.75rem]">
                    {about.eventsTitle}
                </h3>
                <ul role="list" className="grid gap-4 md:grid-cols-2">
                    {about.events.map((event, index) => (
                        <li key={event.name}>
                            <Reveal index={index} className="h-full">
                                <Card className="h-full rounded-lg border-border p-4 shadow-none md:p-6">
                                    <Image
                                        src={event.photo}
                                        alt={event.photoAlt}
                                        width={960}
                                        height={600}
                                        loading="lazy"
                                        sizes="(min-width: 1100px) 460px, (min-width: 768px) calc(50vw - 90px), calc(100vw - 66px)"
                                        className={cn(
                                            "mb-4 h-auto w-full rounded-md",
                                            event.photo === "/events/vivatech-quantum-system-two-stand.webp" && "aspect-[6/5] object-cover",
                                        )}
                                    />
                                    <h4 className="text-xl font-semibold leading-tight">{event.name}</h4>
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
            <Reveal className="max-w-[68ch]"><SkillsGrid locale={locale} title={about.skillsTitle} /></Reveal>
            <section aria-labelledby="beyond-tech" className="mt-8 md:mt-12">
                <h3 id="beyond-tech" className="text-lg font-semibold">{about.beyondTechTitle}</h3>
                <p className="mt-2 max-w-[60ch] text-muted-foreground">{about.beyondTechDescription}</p>
                <ul role="list" className="flex flex-wrap gap-x-5">
                    {interestLinks.map(({ name, url }) => (
                        <li key={url}>
                            <a href={url} className="inline-flex min-h-11 items-center font-medium text-accent underline underline-offset-4 hover:no-underline">
                                {name}
                            </a>
                        </li>
                    ))}
                </ul>
            </section>
        </section>
    );
}
