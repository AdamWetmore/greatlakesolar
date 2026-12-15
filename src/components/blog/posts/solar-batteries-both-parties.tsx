import { Container } from '@/components/layout/container'
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card'
import { blogPosts } from '@/models/blog'
import { BatteryCharging, Building2, UtilityPole } from 'lucide-react'
import Head from 'next/head'
import Image from 'next/image'
import Link from 'next/link'
import NewsletterBand from '@/components/newsletter-band'
import type { ReactNode } from 'react'

const post = blogPosts.find((p) => p.slug === 'solar-batteries-both-parties')!
const siteUrl = 'https://greatlakesolar.com'
const url = `${siteUrl}/resources/blog/${post.slug}`

const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    image: `${siteUrl}${post.image}`,
    datePublished: post.date,
    dateModified: post.date,
    author: {
        '@type': 'Person',
        name: 'Jacob Bechtold',
        jobTitle: 'Owner, Great Lakes Solar',
    },
    editor: { '@type': 'Person', name: 'Naomi Thomson' },
    publisher: {
        '@type': 'Organization',
        name: 'Great Lakes Solar',
        logo: { '@type': 'ImageObject', url: `${siteUrl}/PrimaryLogo.svg` },
    },
    mainEntityOfPage: url,
}

const linkStyle =
    'underline decoration-blue-500 decoration-2 underline-offset-4 hover:opacity-80'

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={linkStyle}
        >
            {children}
        </a>
    )
}

function Photo({
    src,
    alt,
    width,
    height,
    caption,
}: {
    src: string
    alt: string
    width: number
    height: number
    caption?: ReactNode
}) {
    return (
        <figure className="pt-1">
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

// Big colored line for the few sentences we want to stand out.
function PullQuote({ children }: { children: ReactNode }) {
    return (
        <figure className="my-4 border-y-2 border-blue-500 py-6">
            <blockquote className="text-center font-sans text-2xl font-semibold leading-snug text-foreground md:text-3xl">
                {children}
            </blockquote>
        </figure>
    )
}

// Chart 1: 2026 polls. Grey = all Americans, navy = Republicans.
const pollRows = [
    { group: 'All Americans', label: 'more emphasis on solar', source: 'Gallup', value: 66, gop: false },
    { group: 'All Americans', label: 'government should encourage wind and solar', source: 'Pew', value: 65, gop: false },
    { group: 'Republicans', label: 'more emphasis on solar', source: 'Gallup', value: 38, gop: true },
    { group: 'Republicans', label: 'solar in their own community', source: 'NORC', value: 58, gop: true },
    { group: 'Republicans', label: 'more supportive if it lowers bills', source: 'NORC', value: 69, gop: true },
    { group: 'Conservative Republicans', label: 'plug-in solar laws', source: 'Yale', value: 84, gop: true },
]

function PollChart() {
    return (
        <figure className="pt-1">
            <Card className="gap-4">
                <CardHeader>
                    <CardTitle className="text-lg leading-snug md:text-xl">
                        Support for solar grows when it&rsquo;s close to home
                        and lowers bills
                    </CardTitle>
                    <CardDescription>Percent who agree, 2026 polls</CardDescription>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-4">
                        {pollRows.map((r) => (
                            <li key={`${r.group}-${r.label}`}>
                                <p className="text-sm leading-snug md:text-base">
                                    <span className="font-semibold">{r.group}:</span>{' '}
                                    {r.label} ({r.source})
                                </p>
                                <div className="mt-1 h-8 w-full rounded-md bg-muted">
                                    <div
                                        className={`flex h-full items-center justify-end rounded-md pr-3 text-sm font-bold text-white ${r.gop ? 'bg-primary' : 'bg-muted-foreground'}`}
                                        style={{ width: `${r.value}%` }}
                                    >
                                        {r.value}%
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                    <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                        <span className="flex items-center gap-2">
                            <span className="inline-block size-3 rounded-sm bg-muted-foreground" />
                            All Americans
                        </span>
                        <span className="flex items-center gap-2">
                            <span className="inline-block size-3 rounded-sm bg-primary" />
                            Republicans
                        </span>
                    </div>
                </CardContent>
            </Card>
            <figcaption className="mt-2 text-sm opacity-70">
                Support for solar in 2026 polls by Gallup, Pew, Yale, and NORC
                for GoodPower.
            </figcaption>
        </figure>
    )
}

// Chart 2: Lazard 2026 cost ranges, dollars per megawatt-hour.
const costMax = 140
const costTicks = [0, 20, 40, 60, 80, 100, 120, 140]
const costRows = [
    { label: 'New utility-scale solar', low: 40, high: 98, solar: true },
    { label: 'New natural gas plant', low: 51, high: 129, solar: false },
]

function CostChart() {
    return (
        <figure className="pt-1">
            <Card className="gap-4">
                <CardHeader>
                    <CardTitle className="text-lg leading-snug md:text-xl">
                        Cost of power from new plants, before tax credits
                    </CardTitle>
                    <CardDescription>
                        Dollars per megawatt-hour, lower is cheaper (Lazard 2026)
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-5">
                        {costRows.map((r) => (
                            <li key={r.label}>
                                <p className="text-sm font-semibold md:text-base">
                                    {r.label}
                                </p>
                                <div className="relative mt-1 h-9 w-full rounded-md bg-muted">
                                    <div
                                        className={`absolute inset-y-0 flex items-center justify-center rounded-md text-sm font-bold whitespace-nowrap text-white ${r.solar ? 'bg-primary' : 'bg-muted-foreground'}`}
                                        style={{
                                            left: `${(r.low / costMax) * 100}%`,
                                            width: `${((r.high - r.low) / costMax) * 100}%`,
                                        }}
                                    >
                                        ${r.low} to ${r.high}
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                    <div className="relative mt-2 h-5 text-xs opacity-70" aria-hidden="true">
                        {costTicks.map((t, i) => (
                            <span
                                key={t}
                                className={`absolute ${i === 0 ? '' : i === costTicks.length - 1 ? '-translate-x-full' : '-translate-x-1/2'} ${i % 2 === 1 ? 'hidden md:inline' : ''}`}
                                style={{ left: `${(t / costMax) * 100}%` }}
                            >
                                ${t}
                            </span>
                        ))}
                    </div>
                </CardContent>
            </Card>
            <figcaption className="mt-2 text-sm opacity-70">
                Cost of power from new plants before tax credits, in dollars per
                megawatt-hour. Source:{' '}
                <ExternalLink href="https://www.lazard.com/research-insights/lcoeplus/">
                    Lazard&rsquo;s Levelized Cost of Energy+ (2026)
                </ExternalLink>
                .
            </figcaption>
        </figure>
    )
}

// The three other jobs a battery does, as cards.
const batteryJobs = [
    {
        icon: BatteryCharging,
        title: 'Serves as a backup without a generator',
        body: (
            <>
                When the grid goes down, a battery keeps your essential circuits
                running with no fuel to store and no noise, and it switches on by
                itself.
            </>
        ),
    },
    {
        icon: UtilityPole,
        title: 'Helps out the whole grid',
        body: (
            <>
                In Illinois,{' '}
                <ExternalLink href="https://icc.illinois.gov/downloads/public/filing/4/399541.pdf">
                    ComEd&rsquo;s battery rebate pays homes and businesses up
                    front
                </ExternalLink>
                , and in return their batteries help the grid on weekday
                afternoons, when it is most stretched. In Minnesota, regulators
                approved Xcel&rsquo;s{' '}
                <ExternalLink href="https://pv-magazine-usa.com/2026/04/08/minnesota-puc-approves-utility-battery-program-while-deferring-vpp-decisions/">
                    Capacity*Connect program
                </ExternalLink>{' '}
                this spring, which adds 50 to 200 megawatts of utility-owned
                batteries spread across the local grid.
            </>
        ),
    },
    {
        icon: Building2,
        title: 'Lowers business bills',
        body: (
            <>
                For a business, a battery can trim the demand charges that make
                up a big part of many commercial bills.
            </>
        ),
    },
]

const references: { text: string; href: string; extra?: { text: string; href: string } }[] = [
    { text: 'IRS, FAQs on Public Law 119-21 changes to 25D and other credits', href: 'https://www.irs.gov/newsroom/faqs-for-modification-of-sections-25c-25d-25e-30c-30d-45l-45w-and-179d-under-public-law-119-21-139-stat-72-july-4-2025-commonly-known-as-the-one-big-beautiful-bill-obbb' },
    { text: 'IRS Notice 2025-42, beginning of construction (Aug 2025)', href: 'https://www.irs.gov/pub/irs-drop/n-25-42.pdf' },
    { text: 'IRS Notice 2026-11, 100% bonus depreciation (Jan 2026)', href: 'https://www.irs.gov/pub/irs-drop/n-26-11.pdf' },
    { text: 'Section 232 polysilicon proclamation summary, EY (Aug 7, 2026)', href: 'https://globaltaxnews.ey.com/news/2026-1695' },
    { text: 'SEIA / Wood Mackenzie, US Solar Market Insight Q3 2026 (Sept 2026)', href: 'https://seia.org/research-resources/solar-market-insight-report-q3-2026/' },
    { text: 'U.S. EIA, Short-Term Energy Outlook (Nov 10, 2026)', href: 'https://www.eia.gov/outlooks/steo/report/elec_coal_renew.php' },
    { text: 'Gallup (Apr 22, 2026)', href: 'https://news.gallup.com/poll/708620/less-support-solar-wind-energy-nuclear.aspx' },
    { text: 'Pew Research Center (Apr 3, 2026)', href: 'https://www.pewresearch.org/science/2026/04/03/americans-shifting-views-on-energy-issues/' },
    { text: 'Yale Program on Climate Change Communication (Jun 9, 2026)', href: 'https://climatecommunication.yale.edu/publications/climate-change-in-the-american-mind-politics-policy-spring-2026/toc/6/' },
    { text: 'GoodPower / NORC poll memo (Apr 7, 2026)', href: 'https://goodpower.org/wp-content/uploads/2026/04/PUBLIC_GoodPower_NORC-Solar_Poll-Research_Memo.pdf' },
    { text: 'Third Way battleground memo (Nov 6, 2026)', href: 'https://www.thirdway.org/memo/how-republicans-lost-voters-in-2026' },
    { text: 'Canary Media on the "Don\'t Mess With Solar" PAC (Nov 13, 2026)', href: 'https://www.canarymedia.com/articles/politics/solar-pac-revenge-in-congress' },
    { text: 'Inside Climate News on the Invest in Tomorrow Coalition (Aug 29, 2026)', href: 'https://insideclimatenews.org/news/29082026/super-pac-targets-conservatives-against-clean-energy/' },
    { text: 'Canary Media, clean energy super PAC targets (Oct 9, 2026)', href: 'https://www.canarymedia.com/articles/politics/clean-energy-super-pac-target' },
    { text: 'U.S. EIA, Minnesota state profile (no fossil fuel reserves or production)', href: 'https://www.eia.gov/states/MN/analysis' },
    { text: 'Al Jazeera, gas prices after the attack on Iran (Mar 10, 2026)', href: 'https://www.aljazeera.com/news/2026/3/10/us-consumers-express-dismay-over-rising-gas-prices-after-attack-on-iran' },
    { text: 'SEIA, solar and storage supply chain dashboard (US module capacity)', href: 'https://www.seia.org/research-resources/solar-storage-supply-chain-dashboard' },
    { text: 'Fabrizio, Lee & Associates poll for First Solar (Jan 2026)', href: 'https://www.firstsolar.com/Resources/Blogs/GOP-Voter-Support', extra: { text: 'Utility Dive summary', href: 'https://www.utilitydive.com/news/first-solar-survey-republicans-renewable-energy-trump/811504/' } },
    { text: 'Lazard, Levelized Cost of Energy+ 2026', href: 'https://www.lazard.com/research-insights/lcoeplus/', extra: { text: 'Utility Dive summary', href: 'https://utilitydive.com/news/renewables-remain-cheapest-lcoe-rising-lazard/825443/' } },
    { text: 'Ember (Walter, Butler-Sloss, Bond), "The electrotech revolution in 10 charts", DER Task Force (Jan 27, 2026)', href: 'https://www.dertaskforce.com/p/the-electrotech-revolution-in-10' },
    { text: 'Our World in Data, solar panel prices fall about 20% per doubling of capacity', href: 'https://ourworldindata.org/data-insights/solar-panel-prices-have-fallen-by-around-20-every-time-global-capacity-doubled' },
    { text: 'Our World in Data, battery price decline since 1991', href: 'https://ourworldindata.org/battery-price-decline' },
    { text: 'pv magazine USA, John Fitzgerald Weaver, "Moving into a positive political environment for solar: is the ITC coming back?" (Nov 6, 2026)', href: 'https://pv-magazine-usa.com/2026/11/06/moving-into-a-positive-political-environment-for-solar-is-the-itc-coming-back/' },
    { text: 'U.S. Congress, H.R.1, One Big Beautiful Bill Act (Public Law 119-21, July 4, 2025)', href: 'https://www.congress.gov/bill/119th-congress/house-bill/1' },
    { text: 'E2, cancellation impact report, one year after the One Big Beautiful Bill (Jul 2026)', href: 'https://e2.org/wp-content/uploads/2026/07/E2-Cancellation-Impact-Report-2026_final.pdf' },
    { text: 'CoBank, the gas turbine backlog (Mar 2026)', href: 'https://cobank.com/knowledge-exchange/power-plays/power-plays-s6e03' },
    { text: 'S&P Global, U.S. solar panel prices vs. China and Europe (Jun 2026)', href: 'https://www.spglobal.com/market-intelligence/en/news-insights/articles/2026/6/us-solar-panel-imports-fall-to-lowest-level-in-nearly-7-years-in-q1-102231764' },
    { text: 'Our World in Data, solar PV module prices (chart, CC BY; data IRENA, Nemet, Farmer and Lafond)', href: 'https://ourworldindata.org/grapher/solar-pv-prices' },
    { text: 'Brattle Group for Pew, "The National Case for a More Distributed Power Grid" (Nov 2026)', href: 'https://www.brattle.com/the-distributed-grid/' },
    { text: 'Volts, "How to respond to disinformation about clean energy, at scale," with GoodPower CEO Leah Qusba (Sep 2, 2026)', href: 'https://www.volts.wtf/p/how-to-respond-to-disinformation' },
    { text: 'E&E News on AMPED, a new clean energy advocacy firm (May 2026)', href: 'https://www.eenews.net/articles/new-clean-energy-advocacy-firm-mounts-challenge-to-the-groups-in-washington/' },
    { text: 'Volts, "Giving clean electricity a political voice of its own," with Steve McBee (May 29, 2026)', href: 'https://www.volts.wtf/p/giving-clean-electricity-a-political' },
    { text: "pv magazine USA, Minnesota PUC approves Xcel's Capacity*Connect battery program (Apr 8, 2026)", href: 'https://pv-magazine-usa.com/2026/04/08/minnesota-puc-approves-utility-battery-program-while-deferring-vpp-decisions/' },
    { text: 'Illinois Commerce Commission, ComEd Rider SDVPP filing (battery rebate and virtual power plant, Jun 2026)', href: 'https://icc.illinois.gov/downloads/public/filing/4/399541.pdf' },
    { text: 'IRS, elective pay and transferability', href: 'https://www.irs.gov/credits-deductions/elective-pay-and-transferability' },
    { text: 'IRS, Notice 2026-15, interim guidance on prohibited foreign entity rules (Feb 12, 2026)', href: 'https://www.irs.gov/newsroom/treasury-irs-provide-guidance-for-certain-energy-tax-credits-regarding-material-assistance-provided-by-prohibited-foreign-entities-under-the-one-big-beautiful-bill' },
    { text: 'pv magazine USA, Heliene opens its Rogers, Minnesota module factory (Jun 3, 2025)', href: 'https://pv-magazine-usa.com/2025/06/03/heliene-celebrates-opening-of-solar-module-manufacturing-facility-in-minnesota/' },
    { text: 'Utility Dive, Corning, Suniva and Heliene form a U.S. solar supply chain (Mar 11, 2025)', href: 'https://www.utilitydive.com/news/corning-suniva-heliene-hemlock-semiconductor-form-us-solar-supply-chain/742155/' },
    { text: "PG&E, California's biggest home battery test (Aug 4, 2025)", href: 'https://www.pge.com/en/newsroom/currents/future-of-energy/power-to-the-people--california-s-biggest-battery-test-ever-just.html' },
    { text: 'pv magazine USA, California virtual power plants hit a record during the heat wave (Sep 25, 2026)', href: 'https://pv-magazine-usa.com/2026/09/25/california-vpps-hit-record-during-heatwave-as-bill-sits-on-governors-desk/' },
    { text: 'Bollinger, Gillingham, Kirkpatrick and Sexton, "Visibility and Peer Influence in Durable Good Adoption," Marketing Science (2022)', href: 'https://doi.org/10.1287/mksc.2021.1306' },
]

export default function SolarBatteriesBothPartiesPost() {
    return (
        <>
            <Head>
                <title>{post.title}</title>
                <meta name="description" content={post.description} />
                <link rel="canonical" key="canonical" href={url} />
                <meta property="og:type" key="og:type" content="article" />
                <meta property="og:url" key="og:url" content={url} />
                <meta property="og:title" key="og:title" content={post.title} />
                <meta property="og:description" key="og:description" content={post.description} />
                <meta property="og:image" key="og:image" content={`${siteUrl}${post.image}`} />
                <meta property="og:image:width" key="og:image:width" content="1600" />
                <meta property="og:image:height" key="og:image:height" content="900" />
                <meta name="twitter:title" content={post.title} />
                <meta name="twitter:description" content={post.description} />
                <meta name="twitter:image" content={`${siteUrl}${post.image}`} />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(articleSchema),
                    }}
                />
            </Head>
            <article>
                <Container className="pt-6 md:pt-8">
                    <figure className="mx-auto max-w-4xl">
                        <Image
                            src={post.image}
                            alt={post.imageAlt}
                            width={1600}
                            height={900}
                            priority
                            sizes="(min-width: 896px) 896px, 100vw"
                            className="h-auto max-h-[60vh] w-full rounded-xl object-cover object-center"
                        />
                        <figcaption className="mt-2 text-sm opacity-70">
                            A Great Lakes Solar residential project in
                            Lakeville, Minnesota.
                        </figcaption>
                    </figure>
                </Container>
                <Container className="py-6 md:py-8">
                    <div className="mx-auto max-w-3xl">
                        <nav className="mb-6 text-sm">
                            <Link href="/resources" className={linkStyle}>
                                Resources
                            </Link>
                            <span className="px-2 opacity-60">/</span>
                            <Link href="/resources/blog" className={linkStyle}>
                                Blog
                            </Link>
                        </nav>
                        <h1 className="text-left text-3xl leading-tight md:text-5xl">
                            {post.title}
                        </h1>
                        <p className="mt-3 text-sm opacity-70">
                            By Jacob Bechtold, Owner, Great Lakes Solar · Edited
                            by Naomi Thomson · {post.dateLabel}
                        </p>

                        <div className="mt-8 space-y-5 text-base leading-relaxed md:text-lg [&_h2]:pt-6 [&_h2]:text-left [&_h2]:text-2xl [&_h3]:pt-3 [&_h3]:text-left [&_h3]:text-xl [&_h3]:font-bold">
                            <p>
                                Energy has become a major issue for voters and
                                the general public as costs rise and data
                                centers become more prevalent throughout the
                                country. Solar and batteries are a clear answer,
                                as they reduce costs and give homeowners,
                                business owners, states, and the country as a
                                whole energy independence. Many don&rsquo;t see
                                it that way yet.{' '}
                                <strong>
                                    The renewable energy industry needs to seize
                                    this opportunity, and make sure that voters
                                    and policymakers understand why we&rsquo;re
                                    the clear solution to their energy problems.
                                </strong>
                            </p>
                            <p>
                                The rules for solar changed more in the last 18
                                months than in the last ten years (and
                                that&rsquo;s saying something). The solar
                                industry refers to this as the &ldquo;solar
                                coaster&rdquo; because of the extreme boom and
                                busts that come from adding and removing
                                subsidies and tax credits. The US Federal
                                government has not provided a steady policy and
                                environment the last 20+ years, leaving renewable
                                energy businesses struggling to plan and thrive.
                                In this article, I&rsquo;m looking to discuss
                                where renewable energy stands in the current
                                political landscape and where I hope this
                                &ldquo;solar coaster&rdquo; is headed.
                            </p>

                            <h2>Renewable energy isn&rsquo;t a red or blue issue</h2>
                            <p>
                                Most Americans do want more solar. In{' '}
                                <ExternalLink href="https://news.gallup.com/poll/708620/less-support-solar-wind-energy-nuclear.aspx">
                                    Gallup&rsquo;s spring 2026 poll
                                </ExternalLink>
                                , 66% said the country should put more emphasis
                                on solar.{' '}
                                <ExternalLink href="https://www.pewresearch.org/science/2026/04/03/americans-shifting-views-on-energy-issues/">
                                    Pew
                                </ExternalLink>{' '}
                                found 65% want the federal government to
                                encourage wind and solar. Support is lower among
                                Republicans than it was a few years ago, as
                                Gallup&rsquo;s number for Republicans fell to
                                38%, the lowest it has recorded. <em>However</em>,
                                when the question is about solar close to home,
                                the picture changes.{' '}
                                <ExternalLink href="https://climatecommunication.yale.edu/publications/climate-change-in-the-american-mind-politics-policy-spring-2026/toc/6/">
                                    Yale
                                </ExternalLink>{' '}
                                found 84% of conservative Republicans support
                                state laws that let people plug small solar
                                panels into their own homes.{' '}
                                <ExternalLink href="https://goodpower.org/wp-content/uploads/2026/04/PUBLIC_GoodPower_NORC-Solar_Poll-Research_Memo.pdf">
                                    A poll by NORC at the University of Chicago,
                                    paid for by the pro-solar group GoodPower
                                </ExternalLink>
                                , found 58% of Republicans support solar in
                                their own community, and 69% said they would be
                                more supportive if it lowered their bills.
                            </p>

                            <PollChart />

                            <p>
                                That last point matters. Many Republican voters
                                like solar but not in tax credit form.
                            </p>
                            <PullQuote>
                                So the common ground isn&rsquo;t the subsidy.
                                It&rsquo;s the savings on the electric bill.
                            </PullQuote>
                            <p>
                                Who carries the message matters too.{' '}
                                <ExternalLink href="https://www.volts.wtf/p/how-to-respond-to-disinformation">
                                    GoodPower, a pro-solar group,
                                </ExternalLink>{' '}
                                has found that the most convincing voices are
                                trusted local ones, like farmers and fire
                                chiefs, talking about bills and reliability
                                rather than climate. In its own test in 80
                                counties, it says local stories raised support
                                for solar by 11 points in three months.
                            </p>
                            <p>
                                Our industry needs to continue building public
                                approval and turning that into political power.
                                I&rsquo;d like to highlight two organizations
                                that have very different methods for this. A{' '}
                                <ExternalLink href="https://www.eenews.net/articles/new-clean-energy-advocacy-firm-mounts-challenge-to-the-groups-in-washington/">
                                    new group called AMPED
                                </ExternalLink>
                                , started this year by clean energy investor{' '}
                                <ExternalLink href="https://www.volts.wtf/p/giving-clean-electricity-a-political">
                                    Steve McBee
                                </ExternalLink>
                                , wants to give clean energy the political voice
                                that oil and gas have had for decades. It
                                isn&rsquo;t a PAC; it works as a communications,
                                research and fundraising shop for the industry,
                                helping clean energy companies make their case
                                on price, reliability and energy security. It is
                                also building a rapid-response team and a
                                network of online creators to answer attacks on
                                clean energy, and it brings clean energy
                                investors and members of Congress together.
                            </p>
                            <p>
                                On the other hand, Don&rsquo;t Mess With Solar
                                is the slogan of the{' '}
                                <ExternalLink href="https://www.investtomorrow.org/">
                                    Invest in Tomorrow Coalition
                                </ExternalLink>
                                , a super PAC funded and led by solar
                                entrepreneurs and investors. It spent about $17
                                million in the 2026 elections to defeat members
                                of Congress who had worked against clean energy,
                                mostly with ads that never mentioned solar, and
                                won{' '}
                                <ExternalLink href="https://www.canarymedia.com/articles/politics/solar-pac-revenge-in-congress">
                                    19 of the 23 races it targeted
                                </ExternalLink>
                                .{' '}
                                <strong>
                                    AMPED works to make voting for solar
                                    popular; Don&rsquo;t Mess With Solar makes
                                    voting against it costly. Our industry needs
                                    both.
                                </strong>
                            </p>

                            <Photo
                                src="/blog/solar-both-parties/nghia-ribbon-cutting-crowd.jpg"
                                alt="Neighbors and guests talking in front of a Great Lakes Solar backdrop at the Nghia's Auto Service ribbon cutting"
                                width={1600}
                                height={1068}
                                caption={
                                    <>
                                        Neighbors and guests at the solar
                                        ribbon cutting for{' '}
                                        <Link
                                            href="/resources/blog/loon-award-2026-nghia-trinh"
                                            className={linkStyle}
                                        >
                                            Nghia&rsquo;s Auto Service
                                        </Link>{' '}
                                        in North Minneapolis.
                                    </>
                                }
                            />

                            <h2>
                                Solar and batteries deliver what Americans say
                                they want
                            </h2>
                            <p>
                                Across both parties, two priorities come up
                                again and again in energy polling: independence
                                and affordability. Solar and batteries answer
                                both.
                            </p>

                            <h3>Energy independence</h3>
                            <p>
                                <strong>
                                    Solar and batteries turn homeowners and
                                    businesses from power buyers into power
                                    makers.
                                </strong>
                            </p>
                            <p>
                                Every kilowatt-hour you make on your own roof is
                                one you don&rsquo;t have to buy from the
                                utility, at whatever price it charges next year.{' '}
                                <ExternalLink href="https://www.eia.gov/states/MN/analysis">
                                    Minnesota has no coal, oil or natural gas of
                                    its own
                                </ExternalLink>
                                ; the fuel for our power plants and furnaces
                                comes from other states and Canada. Sunshine on
                                a Minnesota roof is about as local as energy
                                gets, and nobody can raise its price. When oil
                                prices jumped after the war with Iran began in
                                late February, the sunlight running every solar
                                panel in the state still cost nothing.
                            </p>
                            <p>
                                More of the equipment is made here now too: U.S.
                                factories can build more than 100 million solar
                                panels a year, though most solar cells are still
                                imported. Some of it is made right here:{' '}
                                <ExternalLink href="https://pv-magazine-usa.com/2025/06/03/heliene-celebrates-opening-of-solar-module-manufacturing-facility-in-minnesota/">
                                    Heliene builds solar panels at factories in
                                    Mountain Iron and Rogers, Minnesota
                                </ExternalLink>
                                , with room to make more than 2 million panels a
                                year, and has paired them with{' '}
                                <ExternalLink href="https://www.utilitydive.com/news/corning-suniva-heliene-hemlock-semiconductor-form-us-solar-supply-chain/742155/">
                                    American-made cells from Suniva
                                </ExternalLink>
                                . Voters notice. A poll of Republican voters by
                                Fabrizio, Lee &amp; Associates for First Solar
                                found 70% support American-made solar, and in
                                the NORC poll, 65% of Republicans backed
                                American solar for energy independence.
                            </p>

                            <h3>Affordability</h3>
                            <p>
                                Even without tax credits, new utility-scale
                                solar is among the lowest-cost power to build in
                                the U.S. According to Lazard&rsquo;s 2026
                                analysis, the all-in cost of utility-scale solar
                                power over the plant&rsquo;s life is about $40
                                to $98 per megawatt-hour, compared with $51 to
                                $129 for a new natural gas plant. On a home or
                                business the math is simpler still: once the
                                system is paid for, the sun doesn&rsquo;t send a
                                bill, so you stabilize part of your electricity
                                cost for 25 years or more while utility rates
                                keep rising.
                            </p>

                            <CostChart />

                            <h3>Savings for everyone, not just the owner</h3>
                            <p>
                                Solar and batteries on homes and businesses help
                                the neighbors too. The industry calls this
                                &ldquo;distributed&rdquo; energy, because it is
                                spread across the grid instead of built as one
                                big power plant. A new study by the{' '}
                                <ExternalLink href="https://www.brattle.com/the-distributed-grid/">
                                    Brattle Group, prepared for Pew
                                </ExternalLink>
                                , found that building more of it across the
                                country could save more than $600 billion in
                                power system costs through 2050 and cut the
                                average household bill by about $122 a year by
                                2050. Here is where the savings come from: about
                                half from not having to build and run as many
                                large power plants, and about a third from
                                putting off upgrades to the neighborhood poles,
                                wires and substations that growing demand would
                                otherwise require. The study is also clear that
                                more than 40% of the savings depends on
                                utilities and regulators changing how they plan
                                the grid, connect new systems and issue permits,
                                so the rules matter as much as the technology.
                            </p>
                            <p>
                                There are other public benefits too. Solar cuts
                                demand on hot summer afternoons, when power is
                                the most expensive for utilities to buy. Power
                                that&rsquo;s generated where it&rsquo;s used
                                travels a much shorter distance, so less is lost
                                along the way. Batteries on many homes and
                                businesses can work together as a &ldquo;virtual
                                power plant&rdquo; when the grid is stretched.
                                During a heat wave this September,{' '}
                                <ExternalLink href="https://pv-magazine-usa.com/2026/09/25/california-vpps-hit-record-during-heatwave-as-bill-sits-on-governors-desk/">
                                    more than 140,000 home batteries in
                                    California sent about 580 megawatts onto the
                                    grid
                                </ExternalLink>
                                , according to the companies that run them. For
                                scale, one megawatt is roughly enough to power
                                500 homes on a hot evening, so that was enough
                                for about 290,000 homes. In an earlier test in
                                July 2025,{' '}
                                <ExternalLink href="https://www.pge.com/en/newsroom/currents/future-of-energy/power-to-the-people--california-s-biggest-battery-test-ever-just.html">
                                    thousands of home batteries sent 535
                                    megawatts to the grid for two hours
                                </ExternalLink>
                                , about the output of a mid-size power plant.
                                Solar and batteries can keep fire stations,
                                churches and warming centers running in an
                                outage. And the work of building all of it is
                                local jobs.
                            </p>

                            <h3>Batteries</h3>
                            <p>
                                A battery stores midday solar for the evening,
                                when people get home from work, the grid is
                                under the most strain and power costs the most.
                                It also does three other jobs:
                            </p>
                            <div className="space-y-4">
                                {batteryJobs.map(({ icon: Icon, title, body }) => (
                                    <Card
                                        key={title}
                                        className="flex-row items-start gap-4 px-5 py-5 md:px-6"
                                    >
                                        <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-muted">
                                            <Icon
                                                className="size-6 text-blue-600"
                                                aria-hidden="true"
                                            />
                                        </div>
                                        <div>
                                            <CardTitle className="text-base leading-snug md:text-lg">
                                                {title}
                                            </CardTitle>
                                            <CardContent className="mt-1 px-0 text-sm leading-relaxed md:text-base">
                                                {body}
                                            </CardContent>
                                        </div>
                                    </Card>
                                ))}
                            </div>
                            <p>
                                That is what most people mean by independence:
                                power you control, at a price you can plan
                                around.
                            </p>

                            <h2>My wishlist for Congress</h2>
                            <p>
                                There is some movement.{' '}
                                <ExternalLink href="https://pv-magazine-usa.com/2026/11/06/moving-into-a-positive-political-environment-for-solar-is-the-itc-coming-back/">
                                    At least seven bills
                                </ExternalLink>{' '}
                                to restore or extend the solar credits have been
                                filed since the 2025 law, including one from a
                                Republican. None has had a committee hearing,
                                and all of them expire when this Congress ends
                                on January 3, 2027, so they would have to be
                                filed again.{' '}
                                <ExternalLink href="https://pv-magazine-usa.com/2026/11/06/moving-into-a-positive-political-environment-for-solar-is-the-itc-coming-back/">
                                    One Wall Street analyst
                                </ExternalLink>{' '}
                                says some Republicans are open to extending the
                                credits; that is possible, but far from certain.{' '}
                                <em>Here is what I&rsquo;d ask the next Congress for:</em>
                            </p>
                            <ol className="list-decimal space-y-4 pl-6 marker:font-bold">
                                <li className="pl-1">
                                    <strong>Give Incentives to Everyone.</strong>{' '}
                                    <em>
                                        Bring back the tax credit for
                                        residential solar and batteries.
                                    </em>{' '}
                                    I think one of the best ways to improve
                                    public opinion on solar and batteries is to
                                    incentivize as many people as possible to
                                    add them to their homes. Home solar also
                                    spreads by example: neighbors see it on
                                    their walk or drive, and{' '}
                                    <ExternalLink href="https://doi.org/10.1287/mksc.2021.1306">
                                        research on rooftop solar has found
                                    </ExternalLink>{' '}
                                    that panels you can see from the street
                                    make the people nearby more likely to go
                                    solar too. Extend the tax credit for
                                    commercial solar and batteries.{' '}
                                    <ExternalLink href="https://www.irs.gov/credits-deductions/elective-pay-and-transferability">
                                        Keep direct pay
                                    </ExternalLink>
                                    , so churches, schools and cities can still
                                    get the credit as cash. And make the credits
                                    easy to use for small businesses that
                                    don&rsquo;t owe much in taxes.
                                </li>
                                <li className="pl-1">
                                    <strong>Stop changing the rules midstream.</strong>{' '}
                                    We need a predictable policy environment
                                    where homeowners and business owners can
                                    make decisions with a longer timeline than 2
                                    years when the federal government might
                                    change their rules. I&rsquo;d rather have a
                                    smaller incentive that lasts ten years than
                                    a big one that changes every two.
                                </li>
                                <li className="pl-1">
                                    <strong>Make the paperwork final and simple.</strong>{' '}
                                    <ExternalLink href="https://www.irs.gov/newsroom/treasury-irs-provide-guidance-for-certain-energy-tax-credits-regarding-material-assistance-provided-by-prohibited-foreign-entities-under-the-one-big-beautiful-bill">
                                        The foreign-supplier and American-made
                                        rules for business projects are still
                                        not final.
                                    </ExternalLink>{' '}
                                    Small businesses and nonprofits need clear
                                    rules they can follow without a team of
                                    lawyers. We should incentivize engineering
                                    and manufacturing renewable energy
                                    technology in America while also ensuring
                                    that we can deliver solar and battery
                                    projects for homeowners and businesses at a
                                    comparable price to other countries. Right
                                    now, solar panels delivered in the U.S.{' '}
                                    <ExternalLink href="https://www.spglobal.com/market-intelligence/en/news-insights/articles/2026/6/us-solar-panel-imports-fall-to-lowest-level-in-nearly-7-years-in-q1-102231764">
                                        cost about three times
                                    </ExternalLink>{' '}
                                    what the same panels cost in China or
                                    Europe.
                                </li>
                                <li className="pl-1">
                                    <strong>
                                        Stop treating this like a partisan
                                        issue.
                                    </strong>{' '}
                                    Renewable Energy can deliver energy
                                    independence and affordability which were
                                    two of the major priorities for voters in
                                    the midterm elections. Solar means energy
                                    security: as the polls above show, most
                                    Republican voters back American-made solar.
                                    It means property rights: people should get
                                    to decide what goes on their own roof or
                                    land. It means manufacturing: solar panels
                                    are made in factories in red and blue states
                                    alike, from Ohio to Minnesota. And nobody in
                                    either party wants a higher power bill. In
                                    the NORC poll,{' '}
                                    <ExternalLink href="https://goodpower.org/wp-content/uploads/2026/04/PUBLIC_GoodPower_NORC-Solar_Poll-Research_Memo.pdf">
                                        lowering electricity bills was the top
                                        energy priority
                                    </ExternalLink>
                                    . All of the homeowners and business owners
                                    that I talk to don&rsquo;t think it should
                                    be a partisan issue either.
                                </li>
                            </ol>

                            <h2>The long view</h2>
                            <p>
                                Policy fights like this year&rsquo;s matter, and
                                as GLS grows we hope to have a say in the future
                                policy that is made. But they are bumps on a
                                much longer curve. A year ago I read{' '}
                                <ExternalLink href="https://www.dertaskforce.com/p/the-electrotech-revolution-in-10">
                                    a report from the energy think tank Ember
                                </ExternalLink>{' '}
                                comparing solar, batteries, electric cars and
                                heat pumps to computers and cell phones in the
                                early 2000s: a technology that keeps getting
                                cheaper until it&rsquo;s everywhere.
                                That&rsquo;s the bet I made when I started Great
                                Lakes Solar. Solar panels have gotten{' '}
                                <ExternalLink href="https://ourworldindata.org/data-insights/solar-panel-prices-have-fallen-by-around-20-every-time-global-capacity-doubled">
                                    about 20% cheaper every time the
                                    world&rsquo;s installed solar has doubled
                                </ExternalLink>
                                , and battery prices are{' '}
                                <ExternalLink href="https://ourworldindata.org/battery-price-decline">
                                    down about 97% since 1991
                                </ExternalLink>
                                .{' '}
                                <strong>
                                    Over the next 10 to 20 years, I believe
                                    we&rsquo;ll want solar and batteries on
                                    almost every home, business, farm and
                                    school.
                                </strong>
                            </p>
                            <p>
                                In the meantime, the practical picture is this.
                                For a business, farm, church or school, the 30%{' '}
                                <Link
                                    href="/resources/blog/federal-solar-tax-credit"
                                    className={linkStyle}
                                >
                                    federal credit
                                </Link>{' '}
                                is still on the table for solar running by the
                                end of 2027, and for batteries well beyond that.
                                For a homeowner, the federal credit is gone for
                                now, but Minnesota&rsquo;s net metering, sales
                                tax exemption and battery incentive still help,
                                and rising rates change the math every year.
                            </p>

                            <Photo
                                src="/blog/nghia-profile/nghias-auto-solar-drone.jpg"
                                alt="Aerial view of Nghia's Auto Service in North Minneapolis with its finished rooftop solar array"
                                width={1920}
                                height={1080}
                                caption={
                                    <>
                                        <Link
                                            href="/resources/blog/loon-award-2026-nghia-trinh"
                                            className={linkStyle}
                                        >
                                            Nghia&rsquo;s Auto Service
                                        </Link>{' '}
                                        in Camden, North Minneapolis, a Great
                                        Lakes Solar project.
                                    </>
                                }
                            />

                            <p>
                                I started Great Lakes Solar because I want
                                Minnesota and the Midwest building that future
                                here, with our own workers and on our own roofs,
                                not watching it get built somewhere else. I
                                believe that the places that build the most
                                solar and batteries now will be the best places
                                for people to live and businesses to do business
                                20 years from now.
                            </p>
                        </div>

                        <div className="mt-10">
                            <NewsletterBand />
                        </div>

                        <div className="mt-4 space-y-5">
                            <h2 className="pt-6 text-left text-2xl">
                                References
                            </h2>
                            <ul className="list-disc space-y-1 pl-5 text-xs leading-snug opacity-80">
                                {references.map((r) => (
                                    <li key={r.href} className="pl-1">
                                        <ExternalLink href={r.href}>{r.text}</ExternalLink>
                                        {r.extra && (
                                            <>
                                                {'; '}
                                                <ExternalLink href={r.extra.href}>
                                                    {r.extra.text}
                                                </ExternalLink>
                                            </>
                                        )}
                                    </li>
                                ))}
                            </ul>

                            <p className="text-xs opacity-60">
                                Lakeville drone photo by Moving Tree Media.
                                Ribbon cutting photo by Ethan Dorn.
                                Nghia&rsquo;s Auto Service drone photo by G2
                                Perspectives. Charts by Great Lakes Solar from
                                the sources above.
                            </p>
                        </div>
                    </div>
                </Container>
            </article>
        </>
    )
}
