// Requirement R2: the list of group classes shows how many places are left in each class, and says so
// when a class is full. The page is rendered the way the server renders it, on the test database.
import { renderToString } from 'react-dom/server'
import { afterEach, beforeAll, describe, expect, it } from 'vitest'
import type { Payload } from 'payload'
import ClinicsPage from '../../src/app/(site)/clinics/page'
import { getTestPayload, resetCollections } from '../setup/payload'
import { refuseUnlessThrowAwayTestDatabase } from '../setup/safety'

// These tests delete every class and booking: never on a real database.
refuseUnlessThrowAwayTestDatabase()

const HOUR = 60 * 60 * 1000

describe('the list of group classes', () => {
  let p: Payload

  beforeAll(async () => {
    p = await getTestPayload()
    await resetCollections(['bookings', 'timeSlots', 'clinics'])
  })
  // The other tests in this folder expect an empty database.
  afterEach(() => resetCollections(['bookings', 'timeSlots', 'clinics']))

  const addClass = (name: string, slug: string, category?: 'relaxation' | 'cardio' | 'strength' | 'dance') =>
    p.create({ collection: 'clinics', data: { name, slug, day: 'Monday', startTime: '18:00', endTime: '19:00', summary: `About ${name}.`, category } })
  const addSlot = (clinic: number, hoursFromNow: number, places: number) =>
    p.create({ collection: 'timeSlots', data: { clinic, startsAt: new Date(Date.now() + hoursFromNow * HOUR).toISOString(), places } })
  const book = (timeSlot: number) =>
    p.create({ collection: 'bookings', data: { timeSlot, name: 'Private Booker', email: 'private@vitalis.example' } })

  // The page as the server renders it, with what the address holds after the "?".
  const page = async (query: Record<string, string> = {}) => renderToString(await ClinicsPage({ searchParams: Promise.resolve(query) }))

  // The card of one class, as the text a user reads (React puts <!-- --> between pieces of text).
  async function card(slug: string): Promise<string> {
    const html = await page()
    const found = html.split('<article').find((part) => part.includes(`href="/clinics/${slug}"`))
    if (!found) throw new Error(`No card for ${slug}`)
    return found.replace(/<!--.*?-->/g, '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ')
  }

  it('shows the places left in each time slot, counted per class', async () => {
    const yoga = await addClass('Yoga', 'yoga')
    const hiit = await addClass('HIIT', 'hiit')
    const first = await addSlot(yoga.id, 24, 3)
    await addSlot(yoga.id, 48, 1)
    await addSlot(hiit.id, 24, 8)
    await book(first.id)

    expect(await card('yoga')).toMatch(/: 2 places left .*: 1 place left .*Book a time slot/)
    expect(await card('hiit')).toMatch(/: 8 places left .*Book a time slot/)
  })

  it('says a class is fully booked, and does not offer to book it', async () => {
    const yoga = await addClass('Yoga', 'yoga')
    const only = await addSlot(yoga.id, 24, 1)
    await book(only.id)

    const text = await card('yoga')
    expect(text).toContain('Fully booked: no places left.')
    expect(text).toContain('See this class')
    expect(text).not.toContain('Book a time slot')
  })

  it('leaves out past time slots, and says so when no time is coming', async () => {
    const yoga = await addClass('Yoga', 'yoga')
    await addSlot(yoga.id, -24, 5)

    const text = await card('yoga')
    expect(text).toContain('No upcoming time slots yet.')
    expect(text).not.toContain('5 places left')
  })

  it('shows the first three times and how many more there are', async () => {
    const yoga = await addClass('Yoga', 'yoga')
    for (const [index, places] of [11, 12, 13, 14, 15].entries()) await addSlot(yoga.id, 24 * (index + 1), places)

    const text = await card('yoga')
    expect(text).toMatch(/11 places left .*12 places left .*13 places left/)
    expect(text).not.toContain('14 places left')
    expect(text).toContain('And 2 more times')
  })

  it('lists the class with the soonest time slot first, and classes without one last', async () => {
    // Added in another order than their time slots, so the order they were added in cannot pass.
    const yoga = await addClass('Yoga', 'yoga')
    const spinning = await addClass('Spinning', 'spinning')
    const hiit = await addClass('HIIT', 'hiit')
    await addClass('Boxing', 'boxing')
    await addSlot(spinning.id, 72, 5)
    await addSlot(hiit.id, 48, 5)
    await addSlot(yoga.id, 24, 5)
    await addSlot(yoga.id, 96, 5)

    const html = await page()
    const order = [...html.matchAll(/<h2.*?<\/h2>/g)].map(([heading]) => heading.replace(/<[^>]*>/g, ''))
    expect(order).toEqual(['Yoga', 'HIIT', 'Spinning', 'Boxing'])
  })

  it("never shows a booking's name or e-mail address", async () => {
    const yoga = await addClass('Yoga', 'yoga')
    const slot = await addSlot(yoga.id, 24, 3)
    await book(slot.id)
    expect(await page()).not.toMatch(/Private Booker|private@vitalis/)
  })

  // Requirement R5 (task 2): the Relaxation filter shows only the relaxing classes, and All classes shows every class again.
  it('shows only the relaxing classes with the Relaxation filter, and every class again with All classes', async () => {
    await addClass('Yoga', 'yoga', 'relaxation')
    await addClass('Pilates', 'pilates', 'relaxation')
    await addClass('HIIT', 'hiit', 'cardio')

    const relax = await page({ category: 'relaxation' })
    expect(relax).toContain('href="/clinics/yoga"')
    expect(relax).toContain('href="/clinics/pilates"')
    expect(relax).not.toContain('href="/clinics/hiit"')
    expect(relax).toMatch(/aria-current="true"[^>]*>Relaxation/)

    const all = await page()
    for (const slug of ['yoga', 'pilates', 'hiit']) expect(all).toContain(`href="/clinics/${slug}"`)
    expect(all).toMatch(/aria-current="true"[^>]*>All classes/)
  })

  it('shows every class when the address holds an unknown filter', async () => {
    await addClass('Yoga', 'yoga', 'relaxation')
    await addClass('HIIT', 'hiit', 'cardio')
    const html = await page({ category: 'xyz' })
    expect(html).toContain('href="/clinics/yoga"')
    expect(html).toContain('href="/clinics/hiit"')
  })

  it('says so when no class is relaxing, with a link to all classes', async () => {
    await addClass('HIIT', 'hiit', 'cardio')
    const html = await page({ category: 'relaxation' })
    expect(html).toContain('No relaxing classes right now.')
    expect(html).toContain('Show all classes')
  })
})