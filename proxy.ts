import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import {
    defaultLocale,
    getLocaleFromPathname,
    getLocalizedPathname,
    hasLocale,
    localeCookieName,
    removeLocaleFromPathname,
    type Locale,
} from "@/lib/i18n/config";

const sectionPaths = new Set(["/about", "/contact", "/projects"]);

function getPreferredLocale(request: NextRequest): Locale {
    const cookieLocale = request.cookies.get(localeCookieName)?.value;

    if (cookieLocale && hasLocale(cookieLocale)) {
        return cookieLocale;
    }

    const acceptLanguage = request.headers.get("accept-language");

    if (!acceptLanguage) {
        return defaultLocale;
    }

    const preferredLocales = acceptLanguage
        .split(",")
        .map((entry) => {
            const [locale, qualityValue] = entry.trim().split(";q=");

            return {
                locale: locale.toLowerCase(),
                quality: qualityValue ? Number(qualityValue) : 1,
            };
        })
        .filter(({ locale, quality }) => locale.length > 0 && !Number.isNaN(quality))
        .sort((left, right) => right.quality - left.quality)
        .map(({ locale }) => locale);

    for (const locale of preferredLocales) {
        const baseLocale = locale.split("-")[0];

        if (hasLocale(baseLocale)) {
            return baseLocale;
        }
    }

    return defaultLocale;
}

export function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl;
    const pathnameLocale = getLocaleFromPathname(pathname);

    const localPath = removeLocaleFromPathname(pathname);
    const isSection = sectionPaths.has(localPath);
    if (pathnameLocale && !isSection) return NextResponse.next();

    const locale = pathnameLocale ?? getPreferredLocale(request);
    const destination = request.nextUrl.clone();
    destination.pathname = getLocalizedPathname(locale, isSection ? "/" : localPath);
    if (isSection) destination.hash = localPath.slice(1);
    return NextResponse.redirect(destination, pathnameLocale ? 308 : 307);
}

export const config = {
    matcher: ["/((?!api|_next|.*\\..*).*)"],
};
