import Link from 'next/link'
import { CalendarDays, ChevronRight, MapPin } from 'lucide-react'
import { Container } from '@/components/layout/container'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { monthlyGroups } from '@/data/events'

export default function Events() {
    return (
        <>
            <Container className="py-8 md:py-12">
                <div className="mx-auto max-w-2xl space-y-4 text-center">
                    <h1>Events</h1>
                    <p>
                        We like getting people together. Here&apos;s where you
                        can find us.
                    </p>
                </div>
            </Container>

            <section className="py-8" aria-labelledby="monthly-heading">
                <Container>
                    <div className="mx-auto max-w-3xl space-y-6">
                        <h2
                            id="monthly-heading"
                            className="text-center text-2xl"
                        >
                            Every month
                        </h2>
                        <ul className="space-y-6">
                            {monthlyGroups.map((group) => (
                                <li key={group.name}>
                                    <Card>
                                        <CardContent className="space-y-4">
                                            <h3 className="text-xl font-semibold">
                                                {group.name}
                                            </h3>
                                            <p>{group.body}</p>
                                            <ul className="space-y-3">
                                                <li className="flex items-center gap-3">
                                                    <CalendarDays
                                                        className="size-5 shrink-0"
                                                        aria-hidden="true"
                                                    />
                                                    {group.when}
                                                </li>
                                                <li className="flex items-center gap-3">
                                                    <MapPin
                                                        className="size-5 shrink-0"
                                                        aria-hidden="true"
                                                    />
                                                    {group.place}
                                                </li>
                                            </ul>
                                            <Button
                                                asChild
                                                className="border-primary-foreground/30 border"
                                            >
                                                <Link href={group.href}>
                                                    See the details{' '}
                                                    <ChevronRight />
                                                </Link>
                                            </Button>
                                        </CardContent>
                                    </Card>
                                </li>
                            ))}
                        </ul>
                    </div>
                </Container>
            </section>

            <section className="pt-8 pb-12" aria-labelledby="quarterly-heading">
                <Container>
                    <div className="mx-auto max-w-3xl space-y-6">
                        <h2
                            id="quarterly-heading"
                            className="text-center text-2xl"
                        >
                            Great Lakes Solar get-togethers
                        </h2>
                        <Card>
                            <CardContent>
                                <p>
                                    We&apos;re planning a bigger event every
                                    quarter. Dates are coming soon.
                                </p>
                            </CardContent>
                        </Card>
                    </div>
                </Container>
            </section>
        </>
    )
}
