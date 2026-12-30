import Image from 'next/image'
import {
    CalendarDays,
    ChevronRight,
    Clock,
    HandHelping,
    Lightbulb,
    MapPin,
    MessageCircleQuestion,
} from 'lucide-react'
import { Container } from '@/components/layout/container'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { formatEventDate, ownersTable } from '@/data/events'

const JOIN_URL =
    "mailto:jbechtold@greatlakesolar.com?subject=The%20Owners'%20Table&body=Hi%20Jacob%2C%0A%0AMy%20name%3A%0AMy%20business%3A%0AWhat%20I'd%20like%20to%20talk%20about%3A%0A"

const topics = [
    {
        icon: Lightbulb,
        title: "Share what's working",
        body: 'How you find customers, hire, price a job, use AI or get your evenings back.',
    },
    {
        icon: MessageCircleQuestion,
        title: "Ask what you're stuck on",
        body: 'Bring one real question. Someone at the table has probably been there.',
    },
    {
        icon: HandHelping,
        title: 'Help each other out',
        body: 'Trade ideas, make an introduction and get to know other owners.',
    },
]

export default function OwnersTable() {
    const [next, ...later] = ownersTable.dates

    return (
        <>
            <Container className="grid grid-cols-1 items-center gap-8 py-8 md:grid-cols-2 md:py-12">
                <div className="space-y-4 text-center md:text-left">
                    <p className="text-foreground text-sm font-semibold tracking-wide uppercase">
                        For small business owners
                    </p>
                    <h1 className="md:text-left">The Owners&apos; Table</h1>
                    <p>
                        Running a small business is easier with people around
                        you who are going through the same thing. The
                        Owners&apos; Table is a community of Twin Cities
                        business owners who get coffee together once a month.
                        Come to talk, ask questions, learn from each other and
                        make some friends.
                    </p>
                    <Button
                        asChild
                        size="lg"
                        className="border-primary-foreground/30 border"
                    >
                        <a href={JOIN_URL}>
                            Ask to join <ChevronRight />
                        </a>
                    </Button>
                </div>
                <Card>
                    <CardContent className="space-y-4">
                        <h2 className="text-left text-2xl">Next meetup</h2>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-3">
                                <CalendarDays
                                    className="size-5 shrink-0"
                                    aria-hidden="true"
                                />
                                <span className="font-semibold">
                                    {formatEventDate(next)}
                                </span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Clock
                                    className="size-5 shrink-0"
                                    aria-hidden="true"
                                />
                                {ownersTable.time}
                            </li>
                            <li className="flex items-center gap-3">
                                <MapPin
                                    className="size-5 shrink-0"
                                    aria-hidden="true"
                                />
                                {ownersTable.place}
                            </li>
                        </ul>
                    </CardContent>
                </Card>
            </Container>

            <section className="py-8" aria-labelledby="topics-heading">
                <Container className="space-y-6">
                    <h2 id="topics-heading" className="text-center text-2xl">
                        What we do
                    </h2>
                    <ul className="mx-auto grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-3">
                        {topics.map((topic) => (
                            <li key={topic.title}>
                                <Card className="h-full">
                                    <CardContent className="flex flex-col items-center gap-3 text-center">
                                        <topic.icon
                                            className="size-8"
                                            aria-hidden="true"
                                        />
                                        <h3 className="font-semibold">
                                            {topic.title}
                                        </h3>
                                        <p className="text-sm">{topic.body}</p>
                                    </CardContent>
                                </Card>
                            </li>
                        ))}
                    </ul>
                </Container>
            </section>

            <Container className="pt-8 pb-12">
                <div className="mx-auto grid max-w-4xl grid-cols-1 items-start gap-6 md:grid-cols-2">
                    <Card className="h-full">
                        <CardContent className="space-y-4">
                            <h2 className="text-left text-2xl">More dates</h2>
                            <p>The third Thursday of every month.</p>
                            <ul className="divide-y">
                                {later.map((date) => (
                                    <li
                                        key={date}
                                        className="py-3 font-semibold"
                                    >
                                        {formatEventDate(date)}
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                    <Card className="h-full">
                        <CardContent className="space-y-4">
                            <Image
                                src="/jacob-bechtold-headshot-square.jpg"
                                alt="Jacob Bechtold"
                                width={400}
                                height={400}
                                className="size-20 rounded-full object-cover"
                            />
                            <p>
                                I run Great Lakes Solar here in Minneapolis.
                                Running a small business is a lot to figure out
                                by yourself, so I wanted a place where owners
                                can talk about all of it and support each other.
                            </p>
                            <p className="font-semibold">
                                Jacob Bechtold, host
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </Container>
        </>
    )
}
