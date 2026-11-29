"use client";

import { useRef, type ReactNode } from "react";
import { useReducedMotion, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";

const terrain = [
    [0, 46], [50, 46], [78, 42], [102, 43], [135, 35], [153, 38], [184, 28], [203, 31],
    [232, 23], [252, 26], [282, 15], [305, 20], [330, 12], [346, 16], [382, 4], [398, 8], [420, 5],
];
const ridge = "M" + terrain.map(([x, y]) => `${x} ${y}`).join(" L");
const distances = terrain.map(([x]) => x);
// The rider and the SVG share coordinates even when the profile stretches.
const heights = terrain.map(([, y]) => `${(y + 28) / 80 * 100}%`);

export function HeroProfile({ children }: { children: ReactNode }) {
    const section = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end start"] });
    const distance = useTransform(scrollYProgress, [0, 1], [25, 395]);
    const x = useTransform(distance, [0, 420], ["0%", "100%"]);
    const y = useTransform(distance, distances, heights);
    const reduced = useReducedMotion();
    return (
        <section ref={section} id="home" tabIndex={-1} aria-labelledby="name" className="route-hero">
            {children}
            <div aria-hidden="true" className="pointer-events-none relative h-16 overflow-clip text-accent md:h-24">
                <svg viewBox="0 -28 420 80" preserveAspectRatio="none" className="absolute inset-0 size-full" fill="none">
                    <path d={ridge} stroke="var(--border)" vectorEffect="non-scaling-stroke" />
                    <m.path d={ridge} stroke="currentColor" strokeWidth="1.5"
                        initial={false} animate={{ pathLength: reduced ? 1 : [0, 1] }}
                        transition={{ duration: reduced ? 0 : 0.8, ease: "easeOut" }} />
                </svg>
                <m.div className="absolute inset-0" style={{ x: reduced ? "12%" : x, y: reduced ? heights[1] : y }}>
                    <svg viewBox="0 0 38 30" className="absolute bottom-full left-0 w-8 -translate-x-1/2 md:w-10"
                        fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
                        <g stroke="var(--foreground)" strokeWidth="1.6">
                            <circle cx="8" cy="22.5" r="6.5" /><circle cx="30" cy="22.5" r="6.5" />
                        </g>
                        <path d="M8 22.5 14 12.5 19 22.5H8m11 0 7-10 4 10M12 12.5h5" strokeWidth="1.7" />
                        <circle cx="22" cy="4" r="2.8" fill="currentColor" stroke="none" />
                        <path d="M19 8l-5 5 6 3-2 6m1-14 4 5h4" strokeWidth="3" />
                    </svg>
                </m.div>
            </div>
        </section>
    );
}

export default function ScrollProgress() {
    const { scrollYProgress } = useScroll({ trackContentSize: true });
    const paths = [
        { box: "0 0 420 52", path: ridge, className: "inset-x-0 top-0 h-1.5 w-full lg:hidden" },
        { box: "0 0 14 420", path: "M1 0 L1 50 3 78 2 102 5 135 4 153 7 184 6 203 9 232 8 252 11 282 9 305 12 330 11 346 13 382 12 398 13 420", className: "top-[20vh] right-1 hidden h-[60vh] w-3 lg:block" },
    ];
    return paths.map(({ box, path, className }) => (
        <svg key={box} aria-hidden="true" viewBox={box} preserveAspectRatio="none"
            className={`pointer-events-none fixed z-40 text-accent motion-reduce:hidden! ${className}`} fill="none">
            <path d={path} stroke="var(--border)" vectorEffect="non-scaling-stroke" />
            <m.path d={path} stroke="currentColor" strokeWidth="2" style={{ pathLength: scrollYProgress }}
                vectorEffect="non-scaling-stroke" />
        </svg>
    ));
}
