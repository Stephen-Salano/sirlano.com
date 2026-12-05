import { defineCollection, defineContentConfig } from '@nuxt/content'
import { z } from 'zod'

// Every fact on the site comes from these files, and every file is checked against its schema at build time.
// Source of truth for the facts themselves: ~/Salano/Me/profile/profile.md (never invent claims).

const monthYear = z.string().regex(/^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4}$/, 'Use "Mon YYYY"')

export default defineContentConfig({
  collections: {
    profile: defineCollection({
      type: 'data',
      source: 'data/profile.yml',
      schema: z.object({
        name: z.string(),
        role: z.string(),
        blurb: z.string(),
        location: z.string(),
        timezone: z.string(),
        timezoneLabel: z.string(),
        availability: z.string(),
        email: z.email(),
        booking: z.url(),
        resume: z.string().startsWith('/'),
        photo: z.string().startsWith('/'),
        languages: z.array(z.string()).min(1),
        links: z.array(z.object({
          label: z.string(),
          href: z.url(),
          icon: z.string()
        })),
        hero: z.object({
          title: z.string(),
          pitch: z.string()
        }),
        about: z.array(z.string()).min(1)
      })
    }),

    experience: defineCollection({
      type: 'data',
      source: 'data/experience/*.yml',
      schema: z.object({
        company: z.string(),
        role: z.string(),
        location: z.string(),
        start: monthYear,
        end: monthYear.or(z.literal('Present')),
        logo: z.string().startsWith('/').optional(),
        // Tile colour token when there is no logo file (Axiss).
        monogram: z.string().max(2).optional(),
        // A dark mark that needs a light tile in both themes (SportPesa).
        logoOnLight: z.boolean().default(false),
        summary: z.string(),
        highlights: z.array(z.string()).default([]),
        stack: z.array(z.string()).default([]),
        order: z.number().int()
      })
    }),

    // Data until the case studies get bodies in M3; then a page collection with /work/<slug> routes.
    projects: defineCollection({
      type: 'data',
      source: 'work/*.md',
      schema: z.object({
        title: z.string(),
        summary: z.string(),
        // What I did and why it mattered, for a quick scan.
        highlights: z.array(z.string()).min(1),
        status: z.enum(['shipped', 'live', 'in-progress', 'completed']),
        visibility: z.enum(['public', 'private']),
        role: z.string(),
        period: z.string().optional(),
        stack: z.array(z.string()).min(1),
        repo: z.url().optional(),
        live: z.url().optional(),
        featured: z.boolean().default(false),
        // A case study exists at /work/<slug> (M3). Until then cards link to the repo, if public.
        caseStudy: z.boolean().default(false),
        order: z.number().int()
      })
    }),

    skills: defineCollection({
      type: 'data',
      source: 'data/skills.yml',
      schema: z.object({
        groups: z.array(z.object({
          label: z.string(),
          items: z.array(z.object({
            name: z.string(),
            icon: z.string().optional(),
            note: z.string().optional()
          })).min(1)
        })).min(1)
      })
    }),

    education: defineCollection({
      type: 'data',
      source: 'data/education.yml',
      schema: z.object({
        degrees: z.array(z.object({
          title: z.string(),
          school: z.string(),
          note: z.string().optional()
        })),
        // Listed only once earned or booked; the section hides while empty.
        certifications: z.array(z.object({
          title: z.string(),
          issuer: z.string(),
          status: z.enum(['planned', 'in-progress', 'earned']),
          url: z.url().optional()
        })).default([])
      })
    }),

    principles: defineCollection({
      type: 'data',
      source: 'data/principles.yml',
      schema: z.object({
        // The four lines from the old site, shown as a code comment above the cards.
        approach: z.array(z.string()).min(1),
        items: z.array(z.object({
          title: z.string(),
          body: z.string(),
          evidence: z.string()
        })).length(4)
      })
    })
  }
})
