import LocaleSwitcher from "@/components/Footer/LocaleSwitcher";
import { getLinks, interestLinks } from "@/datas/links";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { cn } from "@/lib/utils";

interface FooterProps {
    locale: Locale;
    labels: Dictionary["footer"];
    cvLabel: string;
}

export default function Footer({ locale, labels, cvLabel }: FooterProps) {
    const links = [
        { name: cvLabel, url: "/cv.pdf" },
        ...getLinks().filter(({ url }) => url.startsWith("https://")),
        ...interestLinks,
    ];

    return (
        <footer className="border-t border-border">
            <div className="site-container flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-6 text-sm">
                <nav aria-label={labels.links} className="flex flex-wrap items-center gap-x-4">
                    {links.map(({ name, url }) => (
                        <a
                            key={url}
                            href={url}
                            className={cn(
                                "inline-flex min-h-11 min-w-11 items-center underline underline-offset-4",
                                interestLinks.some(link => link.url === url) ? "text-accent hover:no-underline" : "hover:text-accent",
                            )}
                        >
                            {name}
                        </a>
                    ))}
                </nav>
                <LocaleSwitcher currentLocale={locale} label={labels.language} languageLabels={labels.languages} />
            </div>
        </footer>
    );
}
