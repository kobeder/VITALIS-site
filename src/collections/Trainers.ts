import type { CollectionConfig } from 'payload'
import { publicContent } from '../access'
import { checkUniqueSlug } from '../lib/modelIntegrity'
import { slug } from './fields'

// VITALIS trainers. Many-to-many with group classes (clinics): stored on clinics.trainers and shown
// here through the reverse `activities` join.
export const Trainers: CollectionConfig = {
  slug: 'trainers',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'specialties'],
  },
  access: publicContent,
  hooks: {
    beforeChange: [checkUniqueSlug],
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    slug,
    {
      name: 'specialties',
      type: 'text',
      required: true,
      admin: {
        description: 'For example: Yoga, Pilates, Mindfulness.',
      },
    },
    {
      name: 'bio',
      type: 'textarea',
      required: true,
    },
    {
      name: 'photo',
      type: 'upload',
      relationTo: 'media',
    },
    // Reverse side of the many-to-many relation: every group class this trainer teaches.
    {
      name: 'activities',
      type: 'join',
      collection: 'clinics',
      on: 'trainers',
    },
  ],
}
