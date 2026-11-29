import type { Dictionary } from "@/lib/i18n/dictionaries";

function Waypoint({ event }: { event: boolean }) {
    return event ? (
        <path d="M0 0v-12l10 2.5-10 3" fill="var(--accent)" stroke="var(--accent)" strokeLinejoin="round" />
    ) : (
        <circle r="3.5" fill="var(--background)" stroke="var(--accent)" strokeWidth="2" />
    );
}

export default function Timeline({ about }: { about: Dictionary["about"] }) {
    const stops = [
        ...about.experience.map((role) => ({ ...role, event: false })),
        ...about.events.map((event) => ({
            title: event.name, period: event.date, organization: "", detail: "", event: true,
        })),
    ];
    return (
        <ol role="list" className="mt-4 lg:grid lg:grid-cols-5">
            {stops.map((stop, i) => {
                const height = 68 - i * 12;
                const offset = 5 + i * 4;
                const Title = stop.event ? "p" : "h4";
                return (
                    <li key={stop.title} className="relative pb-6 pl-12 last:pb-0 lg:px-0 lg:pb-0">
                        <svg aria-hidden="true" viewBox="0 0 36 100" preserveAspectRatio="none"
                            className="absolute inset-y-0 left-0 h-full w-9 text-muted-foreground lg:hidden">
                            <path d={`M${offset} 0 L${offset + 1} 16 ${offset + 4} 42 ${offset + 2} 70 ${offset + 4} 100`}
                                fill="none" stroke="currentColor" vectorEffect="non-scaling-stroke" />
                        </svg>
                        <svg aria-hidden="true" viewBox="0 0 36 24" className="absolute top-0 left-0 h-6 w-9 lg:hidden">
                            <g transform={`translate(${offset + 1} 15)`}><Waypoint event={stop.event} /></g>
                        </svg>
                        <svg aria-hidden="true" viewBox="0 0 160 80" preserveAspectRatio="none"
                            className="mb-2 hidden h-20 w-full text-muted-foreground lg:block">
                            <path d={`M0 ${height} L20 ${height - 2} 44 ${height - 7} 72 ${height - 4} 112 ${height - 11} 132 ${height - 8} 160 ${height - 12}`}
                                fill="none" stroke="currentColor" vectorEffect="non-scaling-stroke" />
                            <g transform={`translate(20 ${height - 2})`}><Waypoint event={stop.event} /></g>
                        </svg>
                        <div className="lg:pr-4">
                            <p className="font-mono text-label text-muted-foreground">{stop.period}</p>
                            <Title className={stop.event ? "mt-1 text-sm font-medium" : "mt-1 font-semibold leading-snug"}>{stop.title}</Title>
                            {stop.organization && <p className="mt-1 text-sm text-muted-foreground">{stop.organization}</p>}
                            {"detail" in stop && stop.detail && <p className="mt-2 text-sm text-muted-foreground">{stop.detail}</p>}
                        </div>
                    </li>
                );
            })}
        </ol>
    );
}
