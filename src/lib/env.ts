import { z } from 'zod'

// On a production deploy a missing or non-https value (usually localhost copied from
// .env.local) gives way to the project's own production domain, which Vercel provides
// without a protocol. Attaching a custom domain updates it on the next deploy.
function resolveSiteUrl(): string | undefined {
  const configured = process.env.NEXT_PUBLIC_SITE_URL
  const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL

  if (process.env.VERCEL_ENV !== 'production' || configured?.startsWith('https://')) {
    return configured
  }

  return productionHost ? `https://${productionHost}` : configured
}

const envSchema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z.url(),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(1),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1),
  RESEND_API_KEY: z.string().min(1),
  LEAD_NOTIFY_EMAIL: z.email(),
  REVALIDATE_SECRET: z.string().min(16),
  // Every sitemap, robots and canonical URL is built from this, so a live deploy with
  // no https address to fall back on fails the build. Local builds may use localhost.
  NEXT_PUBLIC_SITE_URL: z
    .url()
    .refine(
      (url) => process.env.VERCEL_ENV !== 'production' || url.startsWith('https://'),
      'must be the live https:// address on a production deploy',
    )
    .transform((url) => url.replace(/\/+$/, '')),
  // Optional: GA4 is off (no script, no events) until this is set. The format
  // check also makes it safe to interpolate into the inline gtag snippet.
  NEXT_PUBLIC_GA_MEASUREMENT_ID: z
    .string()
    .regex(/^G-[A-Z0-9]+$/, 'must look like G-XXXXXXXXXX')
    .optional(),
})

// Next inlines NEXT_PUBLIC_* by literal reference only, so process.env cannot be
// spread or indexed dynamically here.
const parsed = envSchema.safeParse({
  NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
  NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
  RESEND_API_KEY: process.env.RESEND_API_KEY,
  LEAD_NOTIFY_EMAIL: process.env.LEAD_NOTIFY_EMAIL,
  REVALIDATE_SECRET: process.env.REVALIDATE_SECRET,
  NEXT_PUBLIC_SITE_URL: resolveSiteUrl(),
  NEXT_PUBLIC_GA_MEASUREMENT_ID: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || undefined,
})

if (!parsed.success) {
  const detail = parsed.error.issues
    .map((issue) => `  ${issue.path.join('.')}: ${issue.message}`)
    .join('\n')

  throw new Error(`Invalid environment variables — see .env.example and CLAUDE.md §10:\n${detail}`)
}

export const env = parsed.data

export type Env = typeof env
