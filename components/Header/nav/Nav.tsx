"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import * as m from "motion/react-m";

import { ModeToggle } from "@/components/Theme/theme-toggle";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { getLocalizedPathname, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";

interface NavProps {
    locale: Locale;
    labels: Dictionary["nav"];
    theme: Dictionary["theme"];
}

const sectionIds = ["home", "projects", "about", "contact"] as const;
type SectionId = (typeof sectionIds)[number];

export default function Nav({ locale, labels, theme }: NavProps) {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);
    const [activeSection, setActiveSection] = useState<SectionId>("home");
    const [drawerTarget, setDrawerTarget] = useState<SectionId | null>(null);
    const homePath = getLocalizedPathname(locale);

    useEffect(() => {
        if (pathname !== homePath) return;
        const sections = sectionIds.map(id => ({ id, element: document.getElementById(id) }));
        const updateFromScroll = () => {
            const root = document.documentElement;
            if (window.scrollY + window.innerHeight >= root.scrollHeight - 1) {
                setActiveSection("contact");
                return;
            }
            const headerOffset = parseFloat(getComputedStyle(root).scrollPaddingTop) + 1;
            let current: SectionId = "home";
            for (const { id, element } of sections) {
                if (element && element.getBoundingClientRect().top <= headerOffset) current = id;
            }
            setActiveSection(current);
        };
        let frame = 0;
        const onScroll = () => {
            if (!frame) frame = window.requestAnimationFrame(() => {
                frame = 0;
                updateFromScroll();
            });
        };
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        window.addEventListener("pageshow", onScroll);
        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
            window.removeEventListener("pageshow", onScroll);
            if (frame) window.cancelAnimationFrame(frame);
        };
    }, [homePath, pathname]);

    const navLinks = (surface: "desktop" | "mobile") => sectionIds.map((id) => {
        const href = `${homePath}#${id}`;
        const isCurrent = pathname === homePath && activeSection === id;

        return (
            <a
                key={href}
                href={href}
                lang={locale}
                hrefLang={locale}
                aria-current={isCurrent ? "location" : undefined}
                className="relative isolate inline-flex min-h-11 min-w-11 items-center justify-center px-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                onClick={(event) => {
                    if (surface !== "mobile" || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                    setDrawerTarget(id);
                    setIsOpen(false);
                }}
            >
                {isCurrent ? (
                    <m.span
                        layoutId={`nav-active-${surface}`}
                        transition={{ duration: 0.17, ease: "easeOut" }}
                        aria-hidden="true"
                        className="absolute inset-x-1 bottom-1 z-0 h-0.5 rounded-full bg-accent"
                    />
                ) : null}
                <span className="relative z-10">{labels[id]}</span>
            </a>
        );
    });

    return (
        <div className="flex items-center gap-2 md:gap-4">
            <nav aria-label={labels.primary} className="mr-2 hidden items-center gap-4 md:flex lg:mr-4 lg:gap-6">
                {navLinks("desktop")}
            </nav>
            <ModeToggle labels={theme} />
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger asChild>
                    <Button variant="outline" className="h-11 px-2 shadow-none hover:bg-card hover:text-foreground md:hidden">
                        {labels.menu}
                    </Button>
                </SheetTrigger>
                <SheetContent
                    side="right"
                    aria-describedby={undefined}
                    onCloseAutoFocus={(event) => {
                        if (!drawerTarget) return;
                        event.preventDefault();
                        document.getElementById(drawerTarget)?.focus({ preventScroll: true });
                        setDrawerTarget(null);
                    }}
                    className="w-72 max-w-full border-border shadow-none data-[state=closed]:duration-150 data-[state=open]:duration-150 [&>button.absolute]:hidden"
                >
                    <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
                        <SheetTitle>{labels.menu}</SheetTitle>
                        <SheetClose asChild>
                            <Button variant="outline" className="h-11 shadow-none hover:bg-card hover:text-foreground">
                                {labels.close}
                            </Button>
                        </SheetClose>
                    </div>
                    <nav aria-label={labels.primary} className="mt-4 flex flex-col items-start gap-2">
                        {navLinks("mobile")}
                    </nav>
                </SheetContent>
            </Sheet>
        </div>
    );
}
