import type { CollectionConfig } from 'payload'
import { publicContent } from '../access'
import { checkUniqueSlug } from '../lib/modelIntegrity'
import { slug } from './fields'

// VITALIS membership tiers (Basic, Premium, All-in). Many-to-many with group classes (clinics).
export const Memberships: CollectionConfig = {
  slug: 'memberships',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'monthlyPrice', 'includesGroupClasses'],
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
      name: 'monthlyPrice',
      type: 'number',
      required: true,
      min: 0,
      admin: {
        description: 'Monthly price in EUR.',
      },
    },
    {
      name: 'includesGroupClasses',
      type: 'checkbox',
      defaultValue: false,
    },
    {
      name: 'summary',
      type: 'textarea',
      required: true,
    },
    // Reverse side of the many-to-many relation: group classes included in this membership.
    {
      name: 'activities',
      type: 'join',
      collection: 'clinics',
      on: 'memberships',
    },
  ],
}
