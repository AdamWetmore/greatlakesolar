import type { GetStaticPaths, GetStaticProps } from 'next'
import dynamic from 'next/dynamic'
import { Container } from '@/components/layout/container'
import NewsletterBand from '@/components/newsletter-band'
import { blogPosts, type BlogPost } from '@/models/blog'

const articleComponents = {
    'solar-batteries-both-parties': dynamic(
        () => import('@/components/blog/posts/solar-batteries-both-parties')
    ),
    'nghia-trinh-north-minneapolis-mechanic': dynamic(
        () => import('@/components/blog/posts/nghia-trinh-profile')
    ),
    'loon-award-2026-nghia-trinh': dynamic(
        () => import('@/components/blog/posts/loon-award-2026-nghia-trinh')
    ),
    'federal-solar-tax-credit': dynamic(
        () => import('@/components/blog/posts/federal-solar-tax-credit')
    ),
}

export const getStaticPaths: GetStaticPaths = async () => ({
    paths: blogPosts.map(({ slug }) => ({ params: { slug } })),
    fallback: false,
})

export const getStaticProps: GetStaticProps<{ post: BlogPost }> = async ({
    params,
}) => {
    const post = blogPosts.find(({ slug }) => slug === params?.slug)
    if (!post) return { notFound: true }
    if (!Object.prototype.hasOwnProperty.call(articleComponents, post.slug)) {
        throw new Error('Missing article component for blog post: ' + post.slug)
    }
    return { props: { post } }
}

// Posts that place the newsletter signup inside the article (above References)
const postsWithInlineNewsletter = new Set(['solar-batteries-both-parties'])

export default function BlogArticle({ post }: { post: BlogPost }) {
    const Article =
        articleComponents[post.slug as keyof typeof articleComponents]
    return (
        <>
            <Article />
            {!postsWithInlineNewsletter.has(post.slug) && (
                <section className="pb-10 md:pb-14">
                    <Container>
                        <NewsletterBand />
                    </Container>
                </section>
            )}
        </>
    )
}
