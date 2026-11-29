"use client";

import type { ReactNode } from "react";
import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";

interface RevealProps {
    children: ReactNode;
    className?: string;
    index?: number;
    fadeOnly?: boolean;
    immediate?: boolean;
}

export default function Reveal({ children, className, index = 0, fadeOnly, immediate }: RevealProps) {
    const reduced = useReducedMotion();
    return (
        <m.div
            className={className}
            initial={fadeOnly && !immediate && !reduced ? { opacity: 0.9 } : false}
            whileInView={reduced || immediate ? undefined : {
                ...(fadeOnly ? { opacity: 1 } : { y: [12, 0], opacity: [0.84, 1] }),
                transition: { duration: 0.36, delay: index * 0.05, ease: "easeOut" },
            }}
            viewport={{ once: true }}
        >{children}</m.div>
    );
}

export function Press({ children }: { children: ReactNode }) {
    const reduced = useReducedMotion();
    return (
        <m.span tabIndex={-1} className="inline-flex" whileHover={reduced ? undefined : { y: -1 }}
            whileTap={reduced ? undefined : { scale: 0.98 }}>
            {children}
        </m.span>
    );
}
