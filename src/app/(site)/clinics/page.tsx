// The group classes' list page, where the menu's "Group classes" link goes. It lists every clinic
// with its next times, the places left in each, and a link to its own page. Until an editor adds a
// clinic in /admin, it says so honestly and explains what the clinic will be, instead of showing an
// empty page.
//
// Task 2 (informational): the "All classes" and "Relaxation" filter above the list. The filter is a
// pair of plain links (?category=relaxation), so it works without JavaScript, the address can be
// shared, and nothing is ever saved. An unknown value in the address shows all classes.
import type { Metadata } from 'next'
import { getPayload } from 'payload'
import { ButtonLink } from '@/components/site/ButtonLink'
import { FramedCard } from '@/components/site/FramedCard'
import { Notice } from '@/components/site/Notice'
import { PageTitle } from '@/components/site/PageTitle'
import { PlacesLeft } from '@/components/site/PlacesLeft'
import { formatWhen, imageFrom } from '@/lib/format'
import config from '@/payload.config'
import { upcomingSlots } from '@/tasks/book-slot/upcomingSlots'

export const dynamic = 'force-dynamic'

// The clinic's picture, from the media library (the seed uploads it). To use another one, upload it
// in /admin and put its file name here.
const CLINIC_IMAGE = 'vitalis-studio'

// The only filter value the page knows. Anything else in the address counts as "All classes".
const RELAXATION = 'relaxation'

const INTENSITY: Record<string, string> = { low: 'Low intensity', medium: 'Medium intensity', high: 'High intensity' }

export const metadata: Metadata = {
  title: 'Group classes',
  description: 'Book a time slot for a group class at VITALIS, from yoga to spinning, or find the classes that help you relax.',
}

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> }

export default async function ClinicsPage({ searchParams }: Props) {
  const { category } = await searchParams
  const relaxOnly = category === RELAXATION

  const payload = await getPayload({ config })
  // The 20 classes added last (only the relaxing ones with the filter). The order users see is made
  // below, from the time slots.
  const newestClasses = (
    await payload.find({
      collection: 'clinics',
      sort: '-createdAt',
      depth: 0,
      limit: 20,
      where: relaxOnly ? { category: { equals: RELAXATION } } : undefined,
    })
  ).docs
  // The next times of every class on this page, with the places left in each.
  const slots = await upcomingSlots(payload, newestClasses.map((clinic) => clinic.id))
  // The class with the soonest time slot comes first, so users on a phone scroll less to the next
  // class they can join. upcomingSlots reads the slots earliest first, so its classes are already in
  // that order. Classes without an upcoming slot go last.
  const soonestFirst = [...slots.keys()]
  const position = (id: number) => (slots.has(id) ? soonestFirst.indexOf(id) : soonestFirst.length)
  const clinics = [...newestClasses].sort((a, b) => position(a.id) - position(b.id))
  const picture = (await payload.find({ collection: 'media', where: { filename: { contains: CLINIC_IMAGE } }, limit: 1 })).docs[0]

  return (
    <div className="pb-6">
      <PageTitle
        title="Group classes"
        intro="Train together, from yoga to spinning. Book a time slot first, so we are ready for you."
        image={imageFrom(picture)}
      />

      <nav aria-label="Filter the group classes" className="mb-block max-w-3xl">
        <ul className="flex flex-wrap gap-2">
          <li>
            <ButtonLink href="/clinics" variant={relaxOnly ? 'secondary' : 'primary'} aria-current={relaxOnly ? undefined : 'true'}>
              All classes
            </ButtonLink>
          </li>
          <li>
            <ButtonLink
              href={`/clinics?category=${RELAXATION}`}
              variant={relaxOnly ? 'primary' : 'secondary'}
              aria-current={relaxOnly ? 'true' : undefined}
            >
              Relaxation
            </ButtonLink>
          </li>
        </ul>
        <p className="mt-2 text-ink-soft" role="status">
          {relaxOnly
            ? `Showing ${clinics.length} relaxing ${clinics.length === 1 ? 'class' : 'classes'}.`
            : `Showing all ${clinics.length} ${clinics.length === 1 ? 'class' : 'classes'}.`}
        </p>
      </nav>

      {clinics.length === 0 && relaxOnly ? (
        <Notice tone="warning" label="No relaxing classes" className="max-w-3xl">
          <p className="font-heading text-xl font-extrabold">No relaxing classes right now.</p>
          <p>
            <ButtonLink href="/clinics" variant="link">Show all classes</ButtonLink>
          </p>
        </Notice>
      ) : clinics.length === 0 ? (
        <Notice tone="warning" label="Not open yet" className="max-w-3xl">
          <p className="font-heading text-xl font-extrabold">The group classes open soon</p>
          <p>When they open, you can book a time slot on this page for the class you want to join.</p>
        </Notice>
      ) : (
        <ul className="grid max-w-3xl gap-block">
          {clinics.map((clinic) => (
            <li key={clinic.id} className="grid">
              <FramedCard title={clinic.name} href={`/clinics/${clinic.slug}`} accent="coral" headingLevel="h2">
                <p className="font-semibold">{formatWhen(clinic)}</p>
                {(clinic.durationMinutes || clinic.intensity) && (
                  <p>
                    {[
                      clinic.durationMinutes ? `${clinic.durationMinutes} minutes` : null,
                      clinic.intensity ? INTENSITY[clinic.intensity] : null,
                    ]
                      .filter(Boolean)
                      .join(' · ')}
                  </p>
                )}
                <p>{clinic.summary}</p>
                <PlacesLeft slots={slots.get(clinic.id) ?? []} />
                <ButtonLink href={`/clinics/${clinic.slug}`} className="w-fit">
                  {/* Only promise a booking when a place is left. */}
                  {slots.get(clinic.id)?.some((slot) => slot.placesLeft > 0) ? 'Book a time slot' : 'See this class'}
                </ButtonLink>
              </FramedCard>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
