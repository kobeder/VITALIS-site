// The group classes' list page, where the menu's "Group classes" link goes. It lists every clinic
// with its next times, the places left in each, and a link to its own page. Until an editor adds a
// clinic in /admin, it says so honestly and explains what the clinic will be, instead of showing an
// empty page.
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
const CLINIC_IMAGE = 'clinic-tools'

export const metadata: Metadata = {
  title: 'Group classes',
  description: 'Book a time slot for a group class at VITALIS, from yoga to spinning.',
}

export default async function ClinicsPage() {
  const payload = await getPayload({ config })
  // The 20 classes added last. The order users see is made below, from the time slots.
  const newestClasses = (await payload.find({ collection: 'clinics', sort: '-createdAt', depth: 0, limit: 20 })).docs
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
      {clinics.length === 0 ? (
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
