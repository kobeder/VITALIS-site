import type { CollectionConfig } from 'payload'
import { publicContent } from '../access'
import { checkUniqueSlug } from '../lib/modelIntegrity'
import { positiveInteger, price, slug } from './fields'

// Wellness treatments (massages, facials, body rituals). Informational in v1; no online booking yet.
export const Treatments: CollectionConfig = {
  slug: 'treatments',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'category', 'durationMinutes', 'price'],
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
      name: 'category',
      type: 'select',
      required: true,
      options: [
        { label: 'Massage', value: 'massage' },
        { label: 'Facial', value: 'facial' },
        { label: 'Body', value: 'body' },
        { label: 'Wellness ritual', value: 'ritual' },
      ],
    },
    {
      name: 'durationMinutes',
      type: 'number',
      required: true,
      min: 1,
      validate: positiveInteger,
      admin: {
        description: 'Duration in minutes, for example 60.',
      },
    },
    price,
    {
      name: 'description',
      type: 'textarea',
      required: true,
    },
    {
      name: 'photo',
      type: 'upload',
      relationTo: 'media',
    },
  ],
}
