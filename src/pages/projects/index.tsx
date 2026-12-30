import IntakeForm from '@/components/forms/intake'
import { Container } from '@/components/layout/container'
import { Card, CardContent } from '@/components/ui/card'
import { projects } from '@/data/projects'
import Image from 'next/image'
import Link from 'next/link'

export default function Projects() {
    return (
        <section className="py-10 md:py-14">
            <Container className="space-y-6">
                <h1>Projects</h1>
                <p className="mx-auto max-w-3xl text-center">
                    A look at finished solar work: the system, the timeline and
                    the people who built it.
                </p>
                <div className="mx-auto grid max-w-xl grid-cols-1 gap-6">
                    {projects.map((project) => (
                        <Link
                            key={project.href}
                            href={project.href}
                            className="group focus-visible:outline-ring block h-full min-w-0 rounded-xl text-left focus-visible:outline-2 focus-visible:outline-offset-4"
                        >
                            <Card className="h-full overflow-hidden pt-0 transition-shadow group-hover:shadow-lg">
                                <div className="relative aspect-[16/9] w-full">
                                    <Image
                                        src={project.image}
                                        alt={project.imageAlt}
                                        fill
                                        priority
                                        sizes="(min-width: 640px) 576px, 100vw"
                                        className="object-cover"
                                    />
                                </div>
                                <CardContent className="space-y-2">
                                    <p className="text-muted-foreground text-sm">
                                        {project.location}
                                    </p>
                                    <h2 className="text-left text-xl font-semibold group-hover:underline group-focus-visible:underline">
                                        {project.title}
                                    </h2>
                                    <p>{project.summary}</p>
                                    <p className="font-bold underline decoration-blue-500 decoration-2 underline-offset-4">
                                        See the project
                                    </p>
                                </CardContent>
                            </Card>
                        </Link>
                    ))}
                </div>
                <div className="space-y-4 pt-4 text-center">
                    <h2>Thinking about solar for your building?</h2>
                    <IntakeForm triggerClassName="border-primary-foreground/30 border" />
                </div>
            </Container>
        </section>
    )
}
