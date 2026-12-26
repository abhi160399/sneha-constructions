'use client'

import { ArrowRight, Award, Calculator, CalendarCheck, Handshake, MapPin } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

import { useQuoteModal } from '@/components/providers/QuoteModalProvider'
import { serviceAreas, trustStats } from '@/content'
import { cn } from '@/lib/utils/cn'

import {
  HeroLeadIn,
  HeroProofStrip,
  HeroRateCard,
  HeroTrustSeal,
  StatNumber,
  type HeroProof,
} from './hero-parts'

/**
 * The sky behind the copy: a pale morning haze, so the headline can be set in
 * the logo's navy and the price in its magenta. It ends on SKY_BASE, the colour
 * the photo's wash starts from, and holds it from a third of the way down, so
 * wherever the photo's top edge lands it meets the same colour.
 */
const SKY = 'bg-[linear-gradient(180deg,#F8FAFD_0%,#E6EEF7_32%,#E6EEF7_100%)]'

/** Washes the top of the photo's sky into SKY_BASE (#E6EEF7), clearing before the scaffolding. */
const PHOTO_WASH =
  'bg-[linear-gradient(180deg,#E6EEF7_0%,rgb(230_238_247/0.85)_45%,rgb(230_238_247/0.4)_75%,transparent_100%)]'

/** Client-supplied, 1920×1080, in public/. */
const HERO_IMAGE = '/hero-section-image.png'
const HERO_ALT =
  'Site engineer in a hard hat going over house plans with a couple, in front of their two-storey home under construction'

const homesDelivered = trustStats[0]

/** The strip along the bottom of the hero: proof first, then the phone number. */
const PROOF: readonly HeroProof[] = [
  {
    icon: Award,
    title: (
      <>
        <StatNumber value={homesDelivered.value} />
        {homesDelivered.suffix} homes
      </>
    ),
    detail: 'delivered in Tumakuru',
  },
  { icon: CalendarCheck, title: 'On-time', detail: 'handover, in writing' },
  { icon: Handshake, title: 'Dedicated', detail: 'local site team' },
]

export function Hero() {
  const { openQuoteModal } = useQuoteModal()

  return (
    <section data-track-location="hero" className="relative isolate overflow-hidden bg-plaster-50">
      <div className="relative">
        {/* ── Sky + copy ─────────────────────────────────────────────────── */}
        <div className={cn('relative', SKY)}>
          <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-5 pt-28 pb-6 text-center sm:pt-32 sm:pb-8 lg:pt-36">
            <HeroLeadIn>Own a plot?</HeroLeadIn>

            <h1 className="mt-3 font-display text-[clamp(2.5rem,5.6vw,4.5rem)] leading-[1.02] font-bold tracking-[-0.035em] text-balance text-ink-800">
              Build your dream home
            </h1>

            <p className="mt-4 max-w-xl animate-hero-support text-base leading-relaxed text-slate-600 sm:text-lg">
              One local team handles your drawings, construction and handover.
            </p>

            <HeroRateCard />

            <div className="mt-7 flex animate-hero-support flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => openQuoteModal({ source: 'Hero Main CTA' })}
                className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-ink-950 py-1.5 pr-1.5 pl-6 font-secondary text-[0.9375rem] font-semibold text-white shadow-[0_12px_32px_-8px_rgb(3_20_36/0.45)] transition-colors duration-150 hover:bg-ink-900"
              >
                Get a free quote
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-500 transition-colors duration-150 group-hover:bg-brand-400">
                  <ArrowRight aria-hidden="true" size={17} strokeWidth={2.25} />
                </span>
              </button>

              <Link
                href="/estimate"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-ink-800/15 bg-white px-6 font-secondary text-[0.9375rem] font-semibold text-ink-800 transition-colors duration-150 hover:border-brand-500 hover:text-brand-500"
              >
                <Calculator aria-hidden="true" size={17} strokeWidth={1.75} />
                Estimate my cost
              </Link>
            </div>

            <p className="mt-5 flex flex-wrap items-center justify-center gap-x-2 font-secondary text-[0.8125rem] font-medium text-slate-600">
              <MapPin aria-hidden="true" size={14} className="text-brand-500" />
              {serviceAreas.map((area) => area.name).join(' · ')}
            </p>
          </div>
        </div>

        {/* ── The site visit ───────────────────────────────────────────── */}
        {/* Pulled up under the copy so the photo's own pale sky sits behind the
          last lines and the scaffolding tops (~40% down the photo) land just
          below them. Phones crop to 4:5 around the engineer and the couple, so
          40% of the box is 50vw; sm+ shows the full 16:9, so it is 22.5vw. */}
        <div className="relative -mt-[calc(50vw-28px)] aspect-[4/5] [mask-image:linear-gradient(to_bottom,transparent,black_14%)] sm:-mt-[calc(22.5vw-48px)] sm:aspect-video">
          <Image
            src={HERO_IMAGE}
            alt={HERO_ALT}
            fill
            priority
            sizes="100vw"
            quality={85}
            className="object-cover object-[52%_100%] sm:object-center"
          />
          {/* Haze: blends the photo's sky into the CSS sky so navy type stays
            ≥7:1 where the two overlap. */}
          <div
            aria-hidden="true"
            className={cn('pointer-events-none absolute inset-x-0 top-0 h-[36%]', PHOTO_WASH)}
          />

          <HeroTrustSeal />
        </div>
      </div>

      {/* ── Proof strip, laid over the ground at the photo's foot ────────── */}
      <HeroProofStrip items={PROOF} />
    </section>
  )
}
