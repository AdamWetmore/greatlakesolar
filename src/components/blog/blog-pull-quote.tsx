import type { ReactNode } from 'react'

export default function PullQuote({
    children,
    attribution,
}: {
    children: ReactNode
    attribution?: string
}) {
    return (
        <figure className="my-4 border-y-2 border-blue-500 py-6">
            <blockquote className="text-foreground text-center font-sans text-2xl leading-snug font-semibold md:text-3xl">
                {children}
            </blockquote>
            {attribution && (
                <figcaption className="mt-3 text-center text-sm uppercase tracking-wide opacity-70">
                    {attribution}
                </figcaption>
            )}
        </figure>
    )
}
