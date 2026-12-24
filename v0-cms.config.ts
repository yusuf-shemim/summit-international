import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    'success-stories': defineCollection({
      label: 'Success stories',
      body: false,
      titleField: 'name',
      schema: z.object({
        name: z.string().min(1),
        photo: fields.image().optional(),
        programme: z.string().optional(),
        university: z.string().optional(),
        city: z.string().optional(),
        intake: z.string().optional(),
        scholarship: z.string().optional(),
        quote: fields.textarea(),
        order: z.number().default(0),
        status: z.enum(['draft', 'published']).default('draft'),
      }),
    }),
  },
})
