import type { CollectionConfig } from 'payload'
import { publicContent } from '../access'
import { checkUniqueSlug, preventDependentDeletion } from '../lib/modelIntegrity'
import { day, positiveInteger, slug, startTime } from './fields'

// The Saturday repair clinic: when and where it happens. Its bookable times are in Time Slots.
export const Clinics: CollectionConfig = {
  slug: 'clinics',
  admin: {
    useAsTitle: 'name',
  },
  access: publicContent,
  hooks: {
    beforeChange: [checkUniqueSlug],
    beforeDelete: [
      preventDependentDeletion(
        'timeSlots',
        'clinic',
        'This clinic still has time slots. Open Time Slots and move each one to another clinic or delete it (move or delete a slot\'s bookings first). Then delete the clinic.',
      ),
    ],
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    slug,
    day,
    startTime,
    {
      name: 'endTime',
      type: 'text',
      required: true,
      admin: {
        description: 'Use the 24-hour clock, for example 17:00.',
      },
    },
    {
      name: 'summary',
      type: 'textarea',
      required: true,
      admin: {
        description: 'If your course gave you a personal code for warm-up 4, put it in this summary.',
      },
    },
    // VITALIS group-class fields (optional so existing records and tests keep working unchanged).
    {
      name: 'category',
      type: 'select',
      options: [
        { label: 'Relaxation', value: 'relaxation' },
        { label: 'Cardio', value: 'cardio' },
        { label: 'Strength', value: 'strength' },
        { label: 'Dance', value: 'dance' },
      ],
      admin: {
        description: 'Used by the Relaxation filter on the Group classes page (R5).',
      },
    },
    {
      name: 'durationMinutes',
      type: 'number',
      min: 1,
      validate: (value: number | null | undefined) => (value === undefined || value === null ? true : positiveInteger(value, {} as never)),
      admin: {
        description: 'Class duration in minutes, for example 60.',
      },
    },
    {
      name: 'intensity',
      type: 'select',
      options: [
        { label: 'Low', value: 'low' },
        { label: 'Medium', value: 'medium' },
        { label: 'High', value: 'high' },
      ],
    },
    {
      name: 'audience',
      type: 'text',
      admin: {
        description: 'Who this class is meant for, for example Beginners and all levels.',
      },
    },
    {
      name: 'priceDropIn',
      type: 'number',
      min: 0,
      admin: {
        description: 'Single-class drop-in price in EUR.',
      },
    },
    {
      name: 'photo',
      type: 'upload',
      relationTo: 'media',
    },
    // Many-to-many with trainers (reverse join: trainers.activities).
    {
      name: 'trainers',
      type: 'relationship',
      relationTo: 'trainers',
      hasMany: true,
    },
    // One-to-many: the studio/facility where this class takes place (reverse join: facilities.activities).
    {
      name: 'facility',
      type: 'relationship',
      relationTo: 'facilities',
    },
    // Many-to-many with memberships (reverse join: memberships.activities).
    {
      name: 'memberships',
      type: 'relationship',
      relationTo: 'memberships',
      hasMany: true,
    },

    // The reverse side (a join) of the one-to-many: one clinic has many time slots. The link is stored
    // once, in each time slot's "clinic" field.
    {
      name: 'timeSlots',
      type: 'join',
      collection: 'timeSlots',
      on: 'clinic',
    },
  ],
}
