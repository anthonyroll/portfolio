import Image from "next/image";
import { notFound } from "next/navigation";

import AboutSection from "@/components/About/AboutSection";
import ContactSection from "@/components/Contact/ContactSection";
import ProjectsSection from "@/components/Projects/ProjectsSection";
import { HeroProfile } from "@/components/Route/Elevation";
import { Press } from "@/components/Route/Reveal";
import { Button } from "@/components/ui/button";
import { hasLocale } from "@/lib/i18n/config";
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

    const { home, nav } = getDictionary(lang);

    return (
        <>
            <HeroProfile>
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-3 pt-5 pb-4 md:items-end md:gap-x-12 md:gap-y-3 md:pt-16 md:pb-8">
                    <h1 id="name" className="text-4xl leading-[1.05] font-bold tracking-tight md:text-[3.25rem]">Anthony Rolland</h1>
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
                                    <a href="#contact">{nav.contact}</a>
                                </Button>
                            </Press>
                            <Press>
                                <Button asChild variant="outline" className="h-11 shadow-none hover:bg-card hover:text-foreground">
                                    {/* oxlint-disable-next-line nextjs/no-html-link-for-pages -- This links to a public PDF, not a page route. */}
                                    <a href="/cv.pdf">{nav.resume}</a>
                                </Button>
                            </Press>
                        </div>
                    </div>
                </div>
            </HeroProfile>
            <ProjectsSection locale={lang} />
            <AboutSection locale={lang} />
            <ContactSection locale={lang} />
        </>
    );
}
