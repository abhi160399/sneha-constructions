'use client'

import { ArrowRight, CalendarClock, Home, ListChecks, MapPin, ShieldCheck } from 'lucide-react'
import Image from 'next/image'

import { useQuoteModal } from '@/components/providers/QuoteModalProvider'
import { serviceAreas } from '@/content'
import { cn } from '@/lib/utils/cn'

import {
  HeroLeadIn,
  HeroProofStrip,
  HeroRateCard,
  HeroTrustSeal,
  type HeroProof,
} from '../hero-parts'
import { proofFigures } from './residential-data'

/**
 * The sky behind the copy: near-white at the top, settling on #DCE8F5 by
 * the middle and holding it, so wherever the photo's top edge lands it meets
 * the same colour. The photo's own sky (sampled: #A3C7E9 at the left, near
 * white at the right) is washed into it. Navy text on it stays above 7:1.
 */
const SKY = 'bg-[linear-gradient(180deg,#F7FAFE_0%,#DCE8F5_45%,#DCE8F5_100%)]'

/** Washes the top of the photo's sky into the CSS sky (#DCE8F5), clearing just before the roofline. */
const PHOTO_WASH =
  'bg-[linear-gradient(180deg,#DCE8F5_0%,rgb(220_232_245/0.85)_45%,rgb(220_232_245/0.35)_78%,transparent_100%)]'

/** Client-supplied, 1920×1080, in public/. */
const HERO_IMAGE = '/residential-hero-bg.png'
const HERO_ALT =
  'A family of three at the gate of a modern two-storey home with a car porch, wood-panelled upper floor and glass balcony'

const [homesHandedOver, , monthsToHandover, warranty] = proofFigures

/** The strip along the bottom of the hero. The rate is already in the rate card, so it is left out here. */
const PROOF: readonly HeroProof[] = [
  { icon: Home, title: `${homesHandedOver.value} homes`, detail: 'handed over' },
  { icon: CalendarClock, title: `${monthsToHandover.value} months`, detail: 'to handover' },
  { icon: ShieldCheck, title: `${warranty.value} warranty`, detail: 'on the structure' },
]

/**
 * Residential hero, in the home hero's language: italic lead-in, navy
 * headline, the rate card and two buttons on a sky, the house rising out of
 * it with the trust seal at its corner, and the proof strip over its foot.
 */
export function ResidentialHero() {
  const { openQuoteModal } = useQuoteModal()

  return (
    <section
      data-track-location="residential-hero"
      className="relative isolate overflow-hidden bg-plaster-50"
    >
      {/* ── Sky + copy ───────────────────────────────────────────────────── */}
      <div className={SKY}>
        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-5 pt-28 pb-8 text-center sm:pt-36 lg:pb-10">
          <HeroLeadIn>Residential construction</HeroLeadIn>

          <h1 className="mt-3 font-display text-[clamp(2.5rem,5.6vw,4.5rem)] leading-[1.02] font-bold tracking-[-0.035em] text-balance text-ink-800">
            Homes built for families like yours
          </h1>

          <p className="mt-4 max-w-2xl animate-hero-support text-base leading-relaxed text-balance text-slate-600 sm:text-lg">
            Duplexes, villas and bungalows. One team from the first drawing to the day you get your
            keys.
          </p>

          <HeroRateCard label="Residential packages" />

          <div className="mt-7 flex animate-hero-support flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() =>
                openQuoteModal({ serviceType: 'Residential', source: 'Residential Hero CTA' })
              }
              className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-ink-950 py-1.5 pr-1.5 pl-6 font-secondary text-[0.9375rem] font-semibold text-white shadow-[0_12px_32px_-8px_rgb(3_20_36/0.45)] transition-colors duration-150 hover:bg-ink-900"
            >
              Get a free quote
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-500 transition-colors duration-150 group-hover:bg-brand-400">
                <ArrowRight aria-hidden="true" size={17} strokeWidth={2.25} />
              </span>
            </button>

            <a
              href="#packages"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-ink-800/15 bg-white px-6 font-secondary text-[0.9375rem] font-semibold text-ink-800 transition-colors duration-150 hover:border-brand-500 hover:text-brand-500"
            >
              <ListChecks aria-hidden="true" size={17} strokeWidth={1.75} />
              Compare packages
            </a>
          </div>

          <p className="mt-5 flex flex-wrap items-center justify-center gap-x-2 font-secondary text-[0.8125rem] font-medium text-slate-600">
            <MapPin aria-hidden="true" size={14} className="text-brand-500" />
            {serviceAreas.map((area) => area.name).join(' · ')}
          </p>
        </div>
      </div>

      {/* ── The house ──────────────────────────────────────────────────── */}
      {/* Pulled up under the copy so the photo's own sky sits behind the last
          lines and the roofline (~35% down the photo) lands just below them.
          Phones crop to 4:5 around the family, so 35% of the box is ~44vw;
          sm+ shows the full 16:9, so it is ~19.7vw. The photo is the LCP
          element, so it loads with priority and nothing animates it. */}
      <div className="relative -mt-[calc(43vw-28px)] aspect-[4/5] [mask-image:linear-gradient(to_bottom,transparent,black_14%)] sm:-mt-[calc(19.5vw-56px)] sm:aspect-video">
        <Image
          src={HERO_IMAGE}
          alt={HERO_ALT}
          fill
          priority
          sizes="100vw"
          quality={85}
          className="object-cover object-[45%_100%] sm:object-center"
        />
        {/* Haze: blends the photo's sky into the CSS sky so navy type stays
            legible where the two overlap. */}
        <div
          aria-hidden="true"
          className={cn('pointer-events-none absolute inset-x-0 top-0 h-[34%]', PHOTO_WASH)}
        />

        <HeroTrustSeal />
      </div>

      {/* ── Proof strip, laid over the house's foot ─────────────────────── */}
      {/* No overlap on phones: the 4:5 crop ends at the family's feet. */}
      <HeroProofStrip items={PROOF} className="mt-0" />
    </section>
  )
}
