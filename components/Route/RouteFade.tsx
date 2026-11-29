"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { useReducedMotion } from "motion/react";

export default function RouteFade({ children }: { children: ReactNode }) {
    const pathname = usePathname();
    const previous = useRef(pathname);
    const content = useRef<HTMLDivElement>(null);
    const reduced = useReducedMotion();
    useLayoutEffect(() => {
        if (previous.current !== pathname && !reduced) {
            content.current?.animate([{ opacity: 0.9 }, { opacity: 1 }], { duration: 150, easing: "ease-out" });
        }
        previous.current = pathname;
    }, [pathname, reduced]);
    return <div ref={content}>{children}</div>;
}
