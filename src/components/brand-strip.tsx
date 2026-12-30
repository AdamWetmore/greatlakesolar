import { useState, type CSSProperties } from 'react'
import Image from 'next/image'
import { Pause, Play } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { brands } from '@/data/brands'
import { cn } from '@/lib/utils'

// One full set of logos. The strip shows two sets end to end so the loop has no
// gap. The second set is decoration, so screen readers skip it.
function LogoList({ copy = false }: { copy?: boolean }) {
    return (
        <ul
            aria-hidden={copy || undefined}
            className={cn(
                'flex shrink-0 items-center gap-14 pr-14 motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-x-12 motion-reduce:gap-y-8 motion-reduce:pr-0 md:gap-18 md:pr-18',
                copy
                    ? 'motion-reduce:hidden'
                    : 'motion-reduce:w-full motion-reduce:shrink'
            )}
        >
            {brands.map(({ file, alt, width, height }) => (
                <li key={file} className="shrink-0">
                    <Image
                        src={`/brands/${file}`}
                        alt={copy ? '' : alt}
                        width={width}
                        height={height}
                        // Lazy logos would pop in as they scroll into view.
                        loading="eager"
                        fetchPriority="low"
                        style={{ '--logo-h': `${height}px` } as CSSProperties}
                        className="h-[calc(var(--logo-h)*0.8)] w-auto max-w-none md:h-(--logo-h)"
                    />
                </li>
            ))}
        </ul>
    )
}

// Slow scrolling strip of the logos of the equipment brands we work with. It
// stops on hover and with the pause button. Visitors who ask their device for
// less motion get a still, centered set instead. The band is white in dark mode
// too, because the logos are made for a white background.
export default function BrandStrip() {
    const [paused, setPaused] = useState(false)

    return (
        <div className="space-y-4">
            <div className="space-y-2 text-center">
                <h2>Brands we work with</h2>
                <p>
                    Solar panels, inverters, racking and batteries, picked to
                    fit your project.
                </p>
            </div>
            <div className="group rounded-xl bg-white py-6">
                <div className="overflow-hidden mask-x-from-90% motion-reduce:mask-none">
                    <div
                        className={cn(
                            'animate-marquee flex w-max group-hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:animate-none',
                            paused && '[animation-play-state:paused]'
                        )}
                    >
                        <LogoList />
                        <LogoList copy />
                    </div>
                </div>
            </div>
            <div className="flex justify-center motion-reduce:hidden">
                <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label={
                        paused
                            ? 'Play the scrolling brand logos'
                            : 'Pause the scrolling brand logos'
                    }
                    onClick={() => setPaused(!paused)}
                >
                    {paused ? (
                        <Play aria-hidden="true" />
                    ) : (
                        <Pause aria-hidden="true" />
                    )}
                </Button>
            </div>
        </div>
    )
}
