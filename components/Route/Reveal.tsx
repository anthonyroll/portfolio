"use client";

import type { ReactNode } from "react";
import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";

interface RevealProps {
    children: ReactNode;
    className?: string;
    index?: number;
    card?: boolean;
    immediate?: boolean;
}

export default function Reveal({ children, className, index = 0, card, immediate }: RevealProps) {
    const reduced = useReducedMotion();
    return (
        <m.div
            className={className}
            tabIndex={card ? -1 : undefined}
            initial={false}
            whileInView={reduced || immediate ? undefined : {
                y: [12, 0], opacity: [0.84, 1],
                transition: { duration: 0.36, delay: index * 0.05, ease: "easeOut" },
            }}
            viewport={{ once: true }}
            whileHover={card && !reduced ? { y: -2 } : undefined}
            whileTap={card && !reduced ? { scale: 0.995 } : undefined}
            transition={{ duration: 0.15, ease: "easeOut" }}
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
