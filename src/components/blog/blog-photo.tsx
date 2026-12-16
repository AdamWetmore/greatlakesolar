import { cn } from '@/lib/utils'
import Image from 'next/image'
import type { ReactNode } from 'react'

export default function Photo({
    src,
    alt,
    width,
    height,
    caption,
    className,
}: {
    src: string
    alt: string
    width: number
    height: number
    caption?: ReactNode
    className?: string
}) {
    return (
        <figure className={cn('pt-1', className)}>
            <Image
                src={src}
                alt={alt}
                width={width}
                height={height}
                sizes="(min-width: 768px) 768px, 100vw"
                className="h-auto w-full rounded-xl"
            />
            {caption && (
                <figcaption className="mt-2 text-sm opacity-70">
                    {caption}
                </figcaption>
            )}
        </figure>
    )
}
