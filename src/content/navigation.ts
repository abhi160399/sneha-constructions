import { materials, services } from './site'

export type NavChild = { href: string; label: string }
export type NavItem = { href: string; label: string; children?: readonly NavChild[] }

/** §8.1 — Home · About · Services ▾ · Materials ▾ · Projects · Contact. */
export const primaryNav: readonly NavItem[] = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  {
    href: '/services',
    label: 'Services',
    children: services.map((service) => ({
      href: `/services/${service.slug}`,
      label: service.name,
    })),
  },
  { href: '/blog', label: 'Blog' },
  {
    href: '/materials',
    label: 'Materials',
    children: materials.map((material) => ({
      href: `/materials/${material.slug}`,
      label: material.name,
    })),
  },
  { href: '/contact', label: 'Contact Us' },
]

/** Footer column 2 — §8.13. */
export const quickLinks: readonly NavChild[] = [
  { href: '/about', label: 'About us' },
  { href: '/services', label: 'Services' },
  { href: '/projects', label: 'Projects' },
  { href: '/estimate', label: 'Build cost estimator' },
  { href: '/contact', label: 'Contact' },
]

export const legalLinks: readonly NavChild[] = [
  { href: '/privacy-policy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Terms & Conditions' },
]

// Routes whose first section is a full-bleed hero the header floats over
// transparently (§8.1, §8.2), and the tone of that hero's top edge. Everywhere
// else the header is a frosted bar from the first pixel.
//   'dark'  — a dark photograph: white header type until the visitor scrolls.
//   'light' — a pale sky: navy header type on a transparent bar.
// The home hero opens on a pale morning haze, so it is 'light'.
export const heroRoutes: ReadonlyMap<string, 'light' | 'dark'> = new Map([['/', 'light']])
