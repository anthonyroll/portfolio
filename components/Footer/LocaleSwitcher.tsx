"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import * as m from "motion/react-m";
import { useLayoutEffect, useRef, useState } from "react";

import { localeCookieName, replaceLocaleInPathname, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";

let pendingSwitch: { destination: string; hash: string; scrollTop: number } | undefined;
const locales: Locale[] = ["fr", "en"];

export default function LocaleSwitcher({
    currentLocale,
    label,
    languageLabels,
}: {
    currentLocale: Locale;
    label: string;
    languageLabels: Dictionary["footer"]["languages"];
}) {
    const pathname = usePathname();
    const navigationTimer = useRef<number | undefined>(undefined);
    const router = useRouter();
    const activeLink = useRef<HTMLAnchorElement>(null);
    const [selectedLocale, setSelectedLocale] = useState<Locale>(currentLocale);

    useLayoutEffect(() => {
        const navigation = pendingSwitch;
        pendingSwitch = undefined;

        if (navigation?.destination === pathname + window.location.search) {
            if (navigation.hash) {
                // Adding the fragment after navigation avoids Next.js scrolling to its target.
                window.history.replaceState(window.history.state, "", navigation.destination + navigation.hash);
            }
            activeLink.current?.focus({ preventScroll: true });
            window.scrollTo({ top: navigation.scrollTop, behavior: "instant" });
            activeLink.current?.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "instant" });
        }
        return () => window.clearTimeout(navigationTimer.current);
    }, [pathname]);

    return (
        <nav aria-label={label} className="relative isolate grid min-h-11 w-fit grid-cols-2 rounded-lg text-sm font-medium before:absolute before:inset-y-1 before:inset-x-0 before:rounded-md before:border before:border-border before:content-['']">
            {locales.map((locale) => {
                const languageLabel = languageLabels[locale];
                const href = replaceLocaleInPathname(pathname, locale);
                const isSelected = locale === selectedLocale;

                return (
                    <Link
                        key={locale}
                        href={href}
                        lang={locale}
                        hrefLang={locale}
                        aria-current={locale === currentLocale ? "true" : undefined}
                        ref={locale === currentLocale ? activeLink : undefined}
                        prefetch={false}
                        scroll={false}
                        className="relative isolate inline-flex min-h-11 min-w-11 items-center justify-center px-3 text-muted-foreground hover:text-foreground"
                        onClick={(event) => {
                            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                            window.clearTimeout(navigationTimer.current);
                            pendingSwitch = undefined;
                            setSelectedLocale(locale);
                            const secure = window.location.protocol === "https:" ? "; Secure" : "";
                            document.cookie = `${localeCookieName}=${locale}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
                        }}
                        onNavigate={(event) => {
                            event.preventDefault();
                            if (locale !== currentLocale) {
                                const { search, hash } = window.location;
                                const destination = href + search;
                                pendingSwitch = {
                                    destination,
                                    hash,
                                    scrollTop: window.scrollY,
                                };
                                const navigate = () => router.push(destination, { scroll: false });
                                if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                                    navigate();
                                } else {
                                    navigationTimer.current = window.setTimeout(navigate, 170);
                                }
                            }
                        }}
                    >
                        {isSelected ? (
                            <m.span
                                layoutId="footer-language-active"
                                transition={{ duration: 0.17, ease: "easeOut" }}
                                aria-hidden="true"
                                className="absolute inset-y-1 inset-x-0 z-0 rounded-lg bg-accent"
                            />
                        ) : null}
                        <span className={selectedLocale !== currentLocale
                            ? "relative z-10 rounded-sm bg-background text-foreground"
                            : isSelected ? "relative z-10 text-accent-foreground" : "relative z-10"}>
                            {languageLabel}
                        </span>
                    </Link>
                );
            })}
        </nav>
    );
}
