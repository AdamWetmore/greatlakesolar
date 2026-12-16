export interface BlogPost {
    slug: string
    title: string
    description: string
    date: string
    dateLabel: string
    image: string
    imageAlt: string
    // `image` is the photo at the top of the post. Optional `thumbnail` (16:9)
    // is used for the blog list cards and the social share preview.
    thumbnail?: string
    thumbnailAlt?: string
}

// Newest first. Register each article component in pages/resources/blog/[slug].tsx.
// Keep public/sitemap.xml in sync when adding a post.
export const blogPosts: BlogPost[] = [
    {
        slug: 'solar-batteries-both-parties',
        title: 'Solar and Batteries Give Voters What Both Parties Promise',
        description:
            'Voters in both parties want lower power bills and energy independence. Jacob Bechtold on why solar and batteries deliver both, and what Congress should do next.',
        date: '2026-12-03',
        dateLabel: 'December 2026',
        image: '/blog/solar-both-parties/lakeville-home-solar-drone.jpg',
        imageAlt: 'Aerial view of a Lakeville, Minnesota home with black solar panels on its roof',
    },
    {
        slug: 'nghia-trinh-north-minneapolis-mechanic',
        title: "Nghia's Auto Service: The Story Behind Camden's Most Loved Mechanic",
        description:
            "Meet Nghia Trinh, the North Minneapolis mechanic who fled Vietnam as a refugee at 15 and built a neighborhood shop where customers stay for life.",
        date: '2026-11-10',
        dateLabel: 'November 2026',
        image: '/blog/nghia-profile/nghia-smiling-header.jpg',
        imageAlt:
            'Nghia Trinh smiling in his navy work coveralls outside his shop',
        thumbnail: '/blog/nghia-profile/nghia-smiling-thumbnail.jpg',
        thumbnailAlt:
            'Nghia Trinh smiling in his navy work coveralls outside his shop',
    },
    {
        slug: 'loon-award-2026-nghia-trinh',
        title: 'Nghia Trinh Receives the First Loon Award',
        description:
            "Great Lakes Solar gave its first Loon Award to Nghia Trinh of Nghia's Auto Service in North Minneapolis. Why he earned it, and why it's named for a loon.",
        date: '2026-11-04',
        dateLabel: 'November 2026',
        image: '/blog/loon-award/jacob-nghia-vetaw-award-header.jpg',
        imageAlt:
            'Jacob Bechtold, Nghia Trinh holding the first Loon Award plaque, and Council Member LaTrisha Vetaw in front of the Great Lakes Solar banner',
        thumbnail: '/blog/loon-award/jacob-nghia-vetaw-award-thumbnail.jpg',
        thumbnailAlt:
            'Jacob Bechtold, Nghia Trinh and Council Member LaTrisha Vetaw smiling in front of the Great Lakes Solar banner at the Loon Award ceremony',
    },
    {
        slug: 'federal-solar-tax-credit',
        title: 'The Federal Solar Tax Credit: Your Questions, Answered',
        description:
            'The federal solar tax credit for businesses and nonprofits: what it is worth, the Dec. 31, 2027 deadline, battery credits, bonus adders and low tax bills.',
        date: '2026-10-13',
        dateLabel: 'October 2026',
        image: '/blog/commercial-rooftop-solar.jpg',
        imageAlt: 'Rows of solar panels on a large commercial rooftop',
    },
]
