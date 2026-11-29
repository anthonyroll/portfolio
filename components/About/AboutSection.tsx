import Image from "next/image";

import SkillsGrid from "@/components/About/SkillsGrid";
import Timeline from "@/components/About/Timeline";
import Reveal from "@/components/Route/Reveal";
import { Card } from "@/components/ui/card";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { cn } from "@/lib/utils";

const spotifyUser = "312epzesjopdjeswdfspr7e2ophq";
const listeningCard = `https://spotify-recently-played.jeffreyca.workers.dev/svg?user=${spotifyUser}&count=3&width=360&header=0&time=0&profile=off&now_playing=0&radius=8`;

export default function AboutSection({ locale }: { locale: Locale }) {
    const { about } = getDictionary(locale);
    const profiles = [
        { label: about.letterboxdLabel, href: "https://letterboxd.com/potla/" },
        { label: about.spotifyLabel, href: `https://open.spotify.com/user/${spotifyUser}` },
    ];

    return (
        <section id="about" tabIndex={-1} aria-labelledby="about-title" className="border-t border-border py-10 md:py-16">
            <Reveal><h2 id="about-title" className="mb-5 text-3xl font-bold tracking-tight md:mb-8 md:text-4xl">{about.title}</h2></Reveal>
            <div className="grid items-start gap-x-12 gap-y-5 md:grid-cols-[1fr_minmax(0,22.5rem)]">
                <div>
                    <p className="max-w-[60ch] text-muted-foreground">{about.introduction}</p>
                    <ul role="list" className="mt-2 flex flex-wrap gap-x-5">
                        {profiles.map(({ label, href }) => (
                            <li key={href}>
                                <a href={href} className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-accent">
                                    {label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
                <Reveal fadeOnly className="w-full max-w-90 motion-reduce:opacity-100!">
                    <figure>
                        <figcaption className="mb-2 text-sm font-semibold">{about.listeningTitle}</figcaption>
                        {(["light", "dark"] as const).map((theme) => {
                            const colors = theme === "light"
                                ? "bg_color=ffffff&text_color=191919&artist_color=565656"
                                : "bg_color=191919&text_color=f2f2f2&artist_color=b4b4b4";
                            const src = `${listeningCard}&theme=${theme}&${colors}`;
                            return (
                                <a key={theme} href={src} className={cn("rounded-lg", theme === "light" ? "block dark:hidden" : "hidden dark:block")}>
                                    <Image src={src} alt={about.listeningAlt} width={360} height={168} unoptimized loading="lazy" className="aspect-360/168 h-auto w-full" />
                                </a>
                            );
                        })}
                    </figure>
                </Reveal>
            </div>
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
        </section>
    );
}
