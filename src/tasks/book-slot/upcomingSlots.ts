// The time slots users can still book, with how many places each one has left. Two pages ask for
// them: the list of group classes and the page of one class. Both use this one function, so they
// always show the same number.
//
// Bookings are private: this reads only HOW MANY bookings each slot has, never a name or an e-mail
// address.
import type { Payload } from 'payload'
import type { SlotChoice } from '@/components/site/SlotPicker'
import { formatSlotTime } from '@/lib/format'

/**
 * The slots of these classes that have not started yet, earliest first, grouped by class:
 * class id -> its slots. A class without upcoming slots is not in the answer.
 */
export async function upcomingSlots(payload: Payload, classIds: number[]): Promise<Map<number, SlotChoice[]>> {
  const byClass = new Map<number, SlotChoice[]>()
  if (classIds.length === 0) return byClass

  const upcoming = await payload.find({
    collection: 'timeSlots',
    where: { clinic: { in: classIds }, startsAt: { greater_than: new Date().toISOString() } },
    sort: 'startsAt',
    depth: 0,
    pagination: false,
    joins: false,
  })
  if (upcoming.docs.length === 0) return byClass

  // The bookings of those slots, in one question to the database. Bookings are private, so this
  // server code reads them with overrideAccess: true, and `select` fetches only which slot each one
  // is for.
  const booked = await payload.find({
    collection: 'bookings',
    where: { timeSlot: { in: upcoming.docs.map((slot) => slot.id) } },
    select: { timeSlot: true },
    depth: 0,
    pagination: false,
    overrideAccess: true,
  })
  // How many bookings each slot has: slot id -> number of bookings.
  const taken = new Map<number, number>()
  for (const booking of booked.docs) {
    const slotId = booking.timeSlot as number
    taken.set(slotId, (taken.get(slotId) ?? 0) + 1)
  }

  for (const slot of upcoming.docs) {
    const classId = slot.clinic as number
    const slots = byClass.get(classId) ?? []
    slots.push({
      id: slot.id,
      label: formatSlotTime(slot.startsAt),
      placesLeft: Math.max(0, slot.places - (taken.get(slot.id) ?? 0)),
    })
    byClass.set(classId, slots)
  }
  return byClass
}
