"use client";

import type { ReactNode } from "react";
import { LazyMotion, MotionConfig } from "motion/react";

const loadFeatures = () => import("./features").then((module) => module.default);

export default function MotionProvider({ children }: { children: ReactNode }) {
    return (
        <MotionConfig reducedMotion="user">
            <LazyMotion features={loadFeatures} strict>{children}</LazyMotion>
        </MotionConfig>
    );
}
