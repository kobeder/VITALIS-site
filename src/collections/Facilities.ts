import type { CollectionConfig } from 'payload'
import { publicContent } from '../access'
import { checkUniqueSlug } from '../lib/modelIntegrity'
import { slug } from './fields'

// Fitness zones, wellness facilities and group-class studios at VITALIS.
export const Facilities: CollectionConfig = {
  slug: 'facilities',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'area'],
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
      name: 'area',
      type: 'select',
      required: true,
      options: [
        { label: 'Fitness', value: 'fitness' },
        { label: 'Wellness', value: 'wellness' },
        { label: 'Studio', value: 'studio' },
      ],
    },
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
    // Reverse side of the one-to-many: group classes hosted in this studio/facility.
    {
      name: 'activities',
      type: 'join',
      collection: 'clinics',
      on: 'facility',
    },
  ],
}
