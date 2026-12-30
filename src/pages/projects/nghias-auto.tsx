import Photo from '@/components/blog/blog-photo'
import { linkStyle } from '@/components/blog/blog-styles'
import IntakeForm from '@/components/forms/intake'
import { Container } from '@/components/layout/container'
import { Card, CardContent } from '@/components/ui/card'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
} from '@/components/ui/table'
import Head from 'next/head'
import Image from 'next/image'
import Link from 'next/link'

const siteUrl = 'https://greatlakesolar.com'
const heroImage = '/projects/nghias-auto/nghias-auto-solar-roof-minneapolis.jpg'

const facts = [
    ['Location', '2525 42nd Ave N, Camden, North Minneapolis'],
    ['System size', '18.92 kilowatts (DC)'],
    ['Panels', '43 SEG Solar panels, 440 watts each'],
    ['Yearly output', 'About 22,300 kilowatt-hours a year (design estimate)'],
    ['Microinverters', 'Enphase, one small inverter behind each panel'],
    ['Utility', 'Xcel Energy'],
    ['Running since', 'October 30, 2026'],
]

const timeline = [
    ['July 2026', 'Nghia signs the agreement.'],
    [
        'August 27',
        'Xcel Energy approves the interconnection, the agreement that lets the system connect to the grid.',
    ],
    ['September 4', 'The City of Minneapolis issues the building permit.'],
    [
        'Late September',
        'Panels arrive and the installers start work on the roof.',
    ],
    ['October 12', 'The system passes its final electrical inspection.'],
    [
        'October 28',
        'Neighbors, friends and customers celebrate at the ribbon cutting.',
    ],
    [
        'October 30',
        'Xcel Energy gives permission to operate, and the system is on.',
    ],
]

const roofQuestion = {
    question: "Can you put solar on a roof that can't carry much weight?",
    answer: "Often, yes, once a structural engineer has checked the building. A licensed engineer did a structural assessment of Nghia's flat roof and found that it could hold an extra 5 pounds per square foot. Our installer, SolarPod, a local Minnesota company with its own patented racking system, then designed the flat roof's racking, the metal frame that holds the panels, to stay within that limit.",
}

const lengthQuestion = {
    question: 'How long did the project take?',
    answer: "A little over three months, from the signed agreement in July to Xcel Energy's permission to operate on October 30, 2026. The first design work came before that. A whole commercial project, with design, permits and utility approval, usually takes 6 to 12 months.",
}

const whoQuestion = {
    question: 'Who does commercial solar for small businesses in Minneapolis?',
    answer: 'Great Lakes Solar does. We are a commercial and residential solar developer working across the Twin Cities, greater Minnesota and western Wisconsin. We look at your roof and your electric bills, design the system, and manage the permits, the installers and the utility approval. You work directly with our founder, Jacob Bechtold.',
}

const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [roofQuestion, lengthQuestion, whoQuestion].map(
        ({ question, answer }) => ({
            '@type': 'Question',
            name: question,
            acceptedAnswer: { '@type': 'Answer', text: answer },
        })
    ),
}

export default function NghiasAutoProject() {
    return (
        <>
            <Head>
                <meta
                    property="og:image"
                    key="og:image"
                    content={`${siteUrl}${heroImage}`}
                />
                <meta
                    property="og:image:width"
                    key="og:image:width"
                    content="1600"
                />
                <meta
                    property="og:image:height"
                    key="og:image:height"
                    content="900"
                />
                <meta name="twitter:image" content={`${siteUrl}${heroImage}`} />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(faqJsonLd),
                    }}
                />
            </Head>
            <Container className="py-6 md:py-8">
                <div className="mx-auto max-w-3xl">
                    <nav className="mb-6 text-sm">
                        <Link href="/projects" className={linkStyle}>
                            Projects
                        </Link>
                        <span className="px-2 opacity-60">/</span>
                        <span>Nghia&apos;s Auto Service</span>
                    </nav>
                    <h1 className="text-left text-3xl leading-tight md:text-5xl">
                        Commercial solar at Nghia&apos;s Auto Service in North
                        Minneapolis
                    </h1>
                    <div className="mt-6 space-y-5 text-base leading-relaxed md:text-lg [&_h2]:pt-3 [&_h2]:text-left [&_h2]:text-2xl">
                        <p>
                            Nghia Trinh opened his auto repair shop on 42nd
                            Avenue North in 2000. The{' '}
                            <span className="whitespace-nowrap">43-panel</span>{' '}
                            commercial solar system on its roof, developed by
                            Great Lakes Solar, has been running since October
                            30, 2026.
                        </p>
                        <figure className="pt-1">
                            <Image
                                src={heroImage}
                                alt="Aerial view of Nghia's Auto Service in North Minneapolis with solar panels on its flat roof"
                                width={1600}
                                height={900}
                                priority
                                sizes="(min-width: 768px) 768px, 100vw"
                                className="h-auto w-full rounded-xl"
                            />
                            <figcaption className="mt-2 text-sm opacity-70">
                                The finished system on the shop&apos;s roof.
                            </figcaption>
                        </figure>

                        <h2>The numbers</h2>
                        <Card className="py-3">
                            <CardContent>
                                <Table>
                                    <TableBody>
                                        {facts.map(([label, value]) => (
                                            <TableRow key={label}>
                                                <TableHead
                                                    scope="row"
                                                    className="w-2/5"
                                                >
                                                    {label}
                                                </TableHead>
                                                <TableCell>{value}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>

                        <h2>{roofQuestion.question}</h2>
                        <p>{roofQuestion.answer}</p>
                        <Photo
                            src="/projects/nghias-auto/nghias-auto-solar-racking.jpg"
                            alt="Metal racking rails laid out across the flat gravel roof of Nghia's Auto Service before the solar panels went on"
                            width={1600}
                            height={1200}
                            caption="The racking going down before the panels."
                        />

                        <h2>Timeline</h2>
                        <ol className="space-y-2">
                            {timeline.map(([date, event]) => (
                                <li key={date}>
                                    <strong>{date}:</strong> {event}
                                </li>
                            ))}
                        </ol>
                        <Photo
                            src="/projects/nghias-auto/nghias-auto-solar-array-from-above.jpg"
                            alt="Looking straight down at the rows of solar panels on the flat roof and the smaller shingled roof of Nghia's Auto Service"
                            width={1600}
                            height={900}
                            caption="The finished panels from above, on the flat roof and the smaller shingled roof."
                        />

                        <h2>{lengthQuestion.question}</h2>
                        <p>{lengthQuestion.answer}</p>
                        <Photo
                            src="/blog/loon-award/loon-award-crowd.jpg"
                            alt="A large group of guests posing with Nghia Trinh in front of the Great Lakes Solar banner at the Nghia's Auto Service ribbon cutting"
                            width={1600}
                            height={1068}
                            caption="Friends, family, neighbors and customers at the ribbon cutting on October 28."
                        />

                        <h2>{whoQuestion.question}</h2>
                        <p>{whoQuestion.answer}</p>

                        <h2>Meet Nghia</h2>
                        <ul className="list-disc space-y-2 pl-6">
                            <li>
                                <Link
                                    href="/resources/blog/nghia-trinh-north-minneapolis-mechanic"
                                    className={linkStyle}
                                >
                                    The story behind Camden&apos;s most loved
                                    mechanic
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/resources/blog/loon-award-2026-nghia-trinh"
                                    className={linkStyle}
                                >
                                    Nghia Trinh receives the first Loon Award
                                </Link>
                            </li>
                        </ul>
                        <p className="text-sm opacity-70">
                            Drone photos by G2 Perspectives. Event photo by
                            Ethan Dorn.
                        </p>
                    </div>
                    <div className="space-y-4 pt-10 text-center">
                        <h2>Thinking about solar for your building?</h2>
                        <IntakeForm triggerClassName="border-primary-foreground/30 border" />
                    </div>
                </div>
            </Container>
        </>
    )
}
