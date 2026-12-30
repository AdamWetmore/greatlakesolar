// Everything on the Events page (/resources/events). Edit dates, times and places here only.

// The Owners' Table: third Thursdays, ISO dates. The first date and the place show as
// "Next meetup", so take a date off the top once it has passed and update the place.
export const ownersTable = {
    place: 'Mojo Coffee Gallery, 2205 California St NE, Minneapolis',
    time: '7:30 to 9:00 AM',
    dates: [
        '2027-01-21',
        '2027-02-18',
        '2027-03-18',
        '2027-04-15',
        '2027-05-20',
    ],
}

export type Group = {
    name: string
    when: string
    place: string
    body: string
    href: string
}

// Groups that meet every month. Add another one here and it shows up on the page.
export const monthlyGroups: Group[] = [
    {
        name: "The Owners' Table",
        when: `Third Thursday of every month, ${ownersTable.time}`,
        place: `Next one: ${ownersTable.place}`,
        body: 'Coffee with other Twin Cities small business owners. Learn from each other, ask questions and help each other out.',
        href: '/owners-table',
    },
]

export function formatEventDate(isoDate: string) {
    return new Intl.DateTimeFormat('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        timeZone: 'UTC',
    }).format(new Date(`${isoDate}T00:00:00Z`))
}
