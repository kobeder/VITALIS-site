// What this is: the short list on a group class's card that says when the class is on next and how
// many places are left, so a user sees a full class before opening it (requirement R2).
//
// It shows the first few time slots and says how many more there are; the class's own page shows them
// all. "Full" is written in words, not only shown in a colour.
import type { SlotChoice } from '@/components/site/SlotPicker'
import { placesLabel } from '@/lib/format'

// How many time slots a card shows, so a class with many times does not make a very long card.
const SHOWN = 3

export function PlacesLeft({ slots }: { slots: SlotChoice[] }) {
  if (slots.length === 0) return <p className="text-ink-soft">No upcoming time slots yet.</p>
  // Every slot is full: say it once, instead of a list that only says "Full".
  if (slots.every((slot) => slot.placesLeft === 0)) {
    return <p className="font-semibold">Fully booked: no places left.</p>
  }
  const more = slots.length - SHOWN
  return (
    <div className="grid gap-1">
      <ul className="grid gap-1">
        {slots.slice(0, SHOWN).map((slot) => (
          <li key={slot.id} className="flex flex-wrap gap-x-2">
            <span>{slot.label}:</span>
            <span className="font-semibold">{placesLabel(slot.placesLeft)}</span>
          </li>
        ))}
      </ul>
      {more > 0 && <p className="text-ink-soft">{more === 1 ? 'And 1 more time' : `And ${more} more times`}</p>}
    </div>
  )
}
