export type Project = {
    href: string
    title: string
    location: string
    summary: string
    image: string
    imageAlt: string
}

// Newest first. Each finished job gets its own page in src/pages/projects.
// When adding one, also add its title and description in src/pages/_app.tsx
// and its URL in public/sitemap.xml and public/llms.txt.
export const projects: Project[] = [
    {
        href: '/projects/nghias-auto',
        title: "Nghia's Auto Service",
        location: 'Camden, North Minneapolis',
        summary:
            'Commercial solar for a neighborhood auto repair shop: 43 panels, 18.92 kilowatts, running since October 30, 2026.',
        image: '/projects/nghias-auto/nghias-auto-solar-roof-minneapolis.jpg',
        imageAlt:
            "Aerial view of Nghia's Auto Service in North Minneapolis with solar panels on its flat roof",
    },
]
