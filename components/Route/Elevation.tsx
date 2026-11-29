"use client";

import { useReducedMotion, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";

const ridge = "M0 46 L50 46 78 42 102 43 135 35 153 38 184 28 203 31 232 23 252 26 282 15 305 20 330 12 346 16 382 4 398 8 420 5";

export function HeroProfile() {
    const reduced = useReducedMotion();
    return (
        <svg aria-hidden="true" viewBox="0 0 420 52" preserveAspectRatio="none"
            className="pointer-events-none block h-10 w-full text-accent md:h-14" fill="none">
            <path d={ridge} stroke="var(--border)" vectorEffect="non-scaling-stroke" />
            <m.path d={ridge} stroke="currentColor" strokeWidth="1.5"
                initial={false} animate={{ pathLength: reduced ? 1 : [0, 1] }}
                transition={{ duration: reduced ? 0 : 0.8, ease: "easeOut" }} />
        </svg>
    );
}

export default function ScrollProgress() {
    const { scrollYProgress } = useScroll({ trackContentSize: true });
    const length = useTransform(scrollYProgress, [0, 1], [0, 1]);
    const paths = [
        { box: "0 0 420 52", path: ridge, className: "inset-x-0 top-0 h-1.5 w-full lg:hidden" },
        { box: "0 0 14 420", path: "M1 0 L1 50 3 78 2 102 5 135 4 153 7 184 6 203 9 232 8 252 11 282 9 305 12 330 11 346 13 382 12 398 13 420", className: "top-[20vh] right-1 hidden h-[60vh] w-3 lg:block" },
    ];
    return paths.map(({ box, path, className }) => (
        <svg key={box} aria-hidden="true" viewBox={box} preserveAspectRatio="none"
            className={`pointer-events-none fixed z-40 text-accent motion-reduce:hidden! ${className}`} fill="none">
            <path d={path} stroke="var(--border)" vectorEffect="non-scaling-stroke" />
            <m.path d={path} stroke="currentColor" strokeWidth="2" style={{ pathLength: length }}
                vectorEffect="non-scaling-stroke" />
        </svg>
    ));
}
