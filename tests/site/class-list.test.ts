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

  const addClass = (name: string, slug: string) =>
    p.create({ collection: 'clinics', data: { name, slug, day: 'Monday', startTime: '18:00', endTime: '19:00', summary: `About ${name}.` } })
  const addSlot = (clinic: number, hoursFromNow: number, places: number) =>
    p.create({ collection: 'timeSlots', data: { clinic, startsAt: new Date(Date.now() + hoursFromNow * HOUR).toISOString(), places } })
  const book = (timeSlot: number) =>
    p.create({ collection: 'bookings', data: { timeSlot, name: 'Private Booker', email: 'private@vitalis.example' } })

  // The card of one class, as the text a user reads (React puts <!-- --> between pieces of text).
  async function card(slug: string): Promise<string> {
    const html = renderToString(await ClinicsPage())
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

    const html = renderToString(await ClinicsPage())
    const order = [...html.matchAll(/<h2.*?<\/h2>/g)].map(([heading]) => heading.replace(/<[^>]*>/g, ''))
    expect(order).toEqual(['Yoga', 'HIIT', 'Spinning', 'Boxing'])
  })

  it("never shows a booking's name or e-mail address", async () => {
    const yoga = await addClass('Yoga', 'yoga')
    const slot = await addSlot(yoga.id, 24, 3)
    await book(slot.id)
    expect(renderToString(await ClinicsPage())).not.toMatch(/Private Booker|private@vitalis/)
  })
})
