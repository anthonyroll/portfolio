import ContactForm from "@/components/Contact/ContactForm";
import Reveal from "@/components/Route/Reveal";
import { getLinks } from "@/datas/links";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

export default function ContactSection({ locale }: { locale: Locale }) {
    const { contact } = getDictionary(locale);

    return (
        <section id="contact" tabIndex={-1} aria-labelledby="contact-title" className="border-t border-border py-10 md:py-16">
            <Reveal><h2 id="contact-title" className="mb-5 text-3xl font-bold tracking-tight md:mb-8 md:text-4xl">{contact.title}</h2></Reveal>
            <ul className="flex flex-wrap gap-x-6 gap-y-1" role="list">
                {getLinks().map(({ name, url }) => (
                    <li key={url} className="first:max-sm:w-full">
                        <a
                            href={url}
                            className="inline-flex min-h-11 min-w-11 items-center font-medium text-accent underline underline-offset-4 hover:no-underline"
                        >
                            {name}
                        </a>
                    </li>
                ))}
            </ul>
            <section aria-labelledby="contact-form" className="mt-6 max-w-[68ch] border-t border-border pt-8">
                <h3 id="contact-form" className="mb-3 text-2xl font-semibold tracking-tight md:text-[1.75rem]">
                    {contact.formTitle}
                </h3>
                <Reveal><ContactForm dictionary={contact} /></Reveal>
            </section>
        </section>
    );
}
