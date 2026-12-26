// The home page: an introduction to VITALIS and a direct path to book a class.
import { getPayload } from 'payload'
import { ButtonLink } from '@/components/site/ButtonLink'
import { Hero } from '@/components/site/Hero'
import { Notice } from '@/components/site/Notice'
import { SITE_NAME, CAMPUS_CYCLE } from '@/content/campus-cycle'
import { formatWhen, imageFrom } from '@/lib/format'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

const LEGACY = /campus cycle|bicycl|workshop|repair|spanner/i
const services = [
  { title: 'Fitness', text: 'Strength, cardio and free weights for your own pace and goals.' },
  { title: 'Group classes', text: 'From yoga and pilates to spinning and HIIT. Find a class that fits your day.' },
  { title: 'Wellness', text: 'Slow down in the sauna, steam bath, pool or relaxation room.' },
]

export default async function HomePage() {
  const payload = await getPayload({ config })
  const home = (await payload.find({ collection: 'pages', where: { slug: { equals: 'home' } }, limit: 1 })).docs[0]
  const picture = (await payload.find({ collection: 'media', where: { filename: { contains: 'vitalis-studio' } }, limit: 1 })).docs[0]
  const clinic = (await payload.find({ collection: 'clinics', sort: '-createdAt', depth: 0, limit: 1 })).docs[0]
  const facts = await payload.findGlobal({ slug: 'site-facts', depth: 0 })
  const title = home?.title && !LEGACY.test(home.title) ? home.title : SITE_NAME
  const intro = home?.intro && !LEGACY.test(home.intro) ? home.intro : 'Make time for movement, strength and recovery. Find your group class at VITALIS, a fitness and wellness club.'
  const pricing = facts.pricingRule && !LEGACY.test(facts.pricingRule) ? facts.pricingRule : CAMPUS_CYCLE.pricingRule

  return (
    <div className="grid gap-section pt-6 sm:pt-10">
      <Hero
        title={title}
        text={intro}
        image={imageFrom(picture)}
        actions={<ButtonLink href="/clinics" size="lg">Explore group classes</ButtonLink>}
      />
      <section aria-labelledby="club-offer" className="grid gap-5">
        <h2 id="club-offer" className="text-3xl">Find your balance</h2>
        <div className="grid gap-5 sm:grid-cols-3">
          {services.map(service => (
            <article key={service.title} className="vitalis-service grid content-start gap-2">
              <h3 className="text-xl">{service.title}</h3>
              <p>{service.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section aria-labelledby="clinic" className="grid items-start gap-block lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <div className="framed grid content-start gap-4 p-6 sm:p-8">
          <h2 id="clinic" className="text-2xl">Book your next class</h2>
          {clinic ? (
            <>
              <p className="font-semibold">{clinic.name} · {formatWhen(clinic)}</p>
              <p>{clinic.summary}</p>
              <ButtonLink href={`/clinics/${clinic.slug}`} className="w-fit">Book a time slot</ButtonLink>
            </>
          ) : (
            <>
              <p className="font-semibold">The group classes open soon.</p>
              <p>When booking opens, choose a class and reserve a place on the Group classes page.</p>
              <ButtonLink href="/clinics" variant="secondary" className="w-fit">View group classes</ButtonLink>
            </>
          )}
        </div>
        <Notice><p>{pricing}</p></Notice>
      </section>
    </div>
  )
}
