import type { MetadataRoute } from "next";

import { getLocalizedPathname, locales } from "@/lib/i18n/config";

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = "https://anthonyrol.me";
    const lastModified = new Date();
    const localizedUrls = Object.fromEntries(
        locales.map((locale) => [locale, `${baseUrl}${getLocalizedPathname(locale)}`]),
    );

    return locales.map((locale) => ({
        url: localizedUrls[locale],
        lastModified,
        changeFrequency: "weekly",
        priority: 1,
        alternates: {
            languages: localizedUrls,
        },
    }));
}
