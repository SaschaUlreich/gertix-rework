import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const margins = z
  .object({
    lgTop: z.number().optional(), lgBottom: z.number().optional(),
    mdTop: z.number().optional(), mdBottom: z.number().optional(),
    smTop: z.number().optional(), smBottom: z.number().optional(),
  })
  .optional();

const button = z.object({ label: z.string(), href: z.string() }).optional();
const base = { id: z.string().optional(), margins };

const block = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("hero"), ...base,
    heading: z.string(), intro: z.string().optional(), button,
    video: z.string().optional(), poster: z.string().optional(),
    ticker: z.array(z.object({ text: z.string(), separator: z.string().default("×") })).default([]),
    tickerDuration: z.number().default(120),
  }),
  z.object({
    type: z.literal("statementText"), ...base,
    text: z.string(),
    kpis: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
  }),
  z.object({
    type: z.literal("textAnimation"), ...base,
    subline: z.string().optional(), heading: z.string(),
    items: z.array(z.string()).default([]), button,
    lottie: z.string().optional(),
  }),
  z.object({ type: z.literal("businessAreas"), ...base, snap: z.boolean().default(true) }),
  z.object({
    type: z.literal("logoGallery"), ...base,
    heading: z.string().optional(),
    logos: z.array(z.object({ image: z.string(), alt: z.string().default(""), href: z.string().optional(), newTab: z.boolean().default(true) })).default([]),
  }),
  z.object({
    type: z.literal("newsletter"), ...base,
    heading: z.string(), subline: z.string().optional(), text: z.string().optional(),
  }),
  z.object({ type: z.literal("postGallery"), ...base, heading: z.string().optional() }),
  z.object({
    type: z.literal("contact"), ...base,
    heading: z.string(), text: z.string().optional(),
  }),
]);

const pages = defineCollection({
  loader: glob({ pattern: "**/*.{yml,yaml}", base: "./src/content/pages" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    blocks: z.array(block).default([]),
  }),
});

const exhibitions = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/exhibitions" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    order: z.number().default(0),
    excerpt: z.string(),
    image: z.string().optional(),
    imageAlt: z.string().default(""),
    video: z.string().optional(),
  }),
});

const businessAreas = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/business-areas" }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    labels: z.array(z.string()).default([]),
    excerpt: z.string(),
    image: z.string().optional(),
    imageAlt: z.string().default(""),
    cardBg: z.string().default("#E8EBEB"),
    scheme: z.enum(["dark-on-light", "light-on-dark"]).default("dark-on-light"),
  }),
});

const settings = defineCollection({
  loader: glob({ pattern: "*.{yml,yaml}", base: "./src/content/settings" }),
  schema: z.object({
    siteName: z.string(),
    nav: z.array(z.object({ label: z.string(), href: z.string() })),
    contact: z.object({
      phone: z.string(), phoneHref: z.string(), whatsapp: z.string(), email: z.string(),
      linkedin: z.string(), booking: z.string(), bookingLabel: z.string(),
      privacyHref: z.string(), formEndpoint: z.string().optional(),
    }),
    footer: z.object({
      newsletterHeading: z.string(), newsletterText: z.string(),
      address: z.string(), copyright: z.string(),
      nav: z.array(z.object({ label: z.string(), href: z.string() })),
      legal: z.array(z.object({ label: z.string(), href: z.string() })),
    }),
    newsletter: z.object({ endpoint: z.string().optional(), privacyHref: z.string() }),
  }),
});

export const collections = { pages, exhibitions, businessAreas, settings };
