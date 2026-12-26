'use client'

import {
  ArrowRight,
  Award,
  Calculator,
  CalendarCheck,
  Handshake,
  MapPin,
  Phone,
} from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import {
  useEffect,
  useRef,
  useState,
  type ComponentType,
  type CSSProperties,
  type ReactNode,
} from 'react'

import { useQuoteModal } from '@/components/providers/QuoteModalProvider'
import { contact, serviceAreas, site, trustStats } from '@/content'
import { cn } from '@/lib/utils/cn'

/**
 * Counts up from zero once the figure scrolls into view. The server renders the
 * final number, so no-JS visitors, crawlers and reduced-motion visitors all get
 * the real figure. Plain rAF — no motion library for one integer.
 */
function StatNumber({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [display, setDisplay] = useState(value)

  useEffect(() => {
    const node = ref.current
    if (!node || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        observer.disconnect()
        const start = performance.now()
        const duration = 1400
        const tick = (now: number) => {
          const t = Math.min((now - start) / duration, 1)
          const eased = 1 - Math.pow(1 - t, 3)
          setDisplay(Math.round(eased * value))
          if (t < 1) frame = requestAnimationFrame(tick)
        }
        setDisplay(0)
        frame = requestAnimationFrame(tick)
      },
      { threshold: 0.6 },
    )
    observer.observe(node)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [value])

  return (
    <span ref={ref} className="tabular-nums">
      {display.toLocaleString('en-IN')}
    </span>
  )
}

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
const rate = site.baseRateSqft.toLocaleString('en-IN')

type Proof = {
  icon: ComponentType<{ size?: number; strokeWidth?: number; 'aria-hidden'?: boolean }>
  title: ReactNode
  detail: string
}

/** The strip along the bottom of the hero: proof first, then the phone number. */
const PROOF: readonly Proof[] = [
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
          {/* Desktop-only seal, top right — the banner's trust mark. */}
          <div className="absolute top-32 right-10 z-10 hidden animate-hero-support items-center gap-3 xl:flex 2xl:right-16">
            <span
              aria-hidden="true"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-500 text-white ring-4 ring-brand-100"
            >
              <Award size={22} strokeWidth={1.75} />
            </span>
            <p className="font-secondary text-sm leading-snug font-semibold text-ink-800">
              Tumakuru&rsquo;s trusted
              <br />
              construction company
            </p>
          </div>

          <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-5 pt-28 pb-6 text-center sm:pt-32 sm:pb-8 lg:pt-36">
            <p className="inline-flex items-center rounded-xl bg-brand-500 px-5 py-2 font-display text-xl font-bold tracking-tight text-white shadow-[0_10px_24px_-10px_rgb(206_28_115/0.7)] sm:text-2xl">
              Own a plot?
            </p>

            <h1 className="mt-5 font-display text-[clamp(2.5rem,5.6vw,4.5rem)] leading-[1.02] font-bold tracking-[-0.035em] text-ink-800">
              Build your dream home
            </h1>

            {/* Dimension line — a drawing's measurement mark, not a gradient bar. */}
            <div aria-hidden="true" className="mt-5 flex items-center">
              <span className="h-3 w-px bg-ink-800/35" />
              <span className="h-px w-10 bg-ink-800/25 sm:w-16" />
              <span className="h-[3px] w-20 rounded-full bg-brand-500 sm:w-28" />
              <span className="h-px w-10 bg-ink-800/25 sm:w-16" />
              <span className="h-3 w-px bg-ink-800/35" />
            </div>

            <p className="mt-5 animate-hero-support text-base text-slate-600 sm:text-xl">
              Turnkey construction packages starting from
            </p>
            <p className="mt-1 flex animate-hero-support items-baseline justify-center gap-2 font-display">
              <span className="text-[clamp(3rem,6vw,4.75rem)] leading-none font-bold tracking-tight text-brand-500 tabular-nums">
                ₹{rate}
                <sup className="ml-0.5 align-super text-[0.45em]">*</sup>
              </span>
              <span className="text-lg font-medium text-ink-800 sm:text-2xl">/ sq ft</span>
            </p>

            <div className="mt-7 flex animate-hero-support flex-wrap items-center justify-center gap-x-6 gap-y-3">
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
                className="inline-flex min-h-12 items-center gap-2 font-secondary text-[0.9375rem] font-semibold text-ink-800 underline-offset-4 transition-colors duration-150 hover:text-brand-500 hover:underline"
              >
                <Calculator aria-hidden="true" size={17} strokeWidth={1.75} />
                Estimate my cost
              </Link>
            </div>

            <p className="mt-5 hidden items-center gap-2 font-secondary text-[0.8125rem] font-medium text-slate-600 sm:flex">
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
        </div>
      </div>

      {/* ── Proof strip, laid over the ground at the photo's foot ────────── */}
      <div className="relative z-10 -mt-6 border-t-2 border-ink-800 bg-white sm:-mt-[2.5vw]">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8 lg:px-12">
          {/* The magenta tab riding the navy rule, left — the banner's accent. */}
          <span
            aria-hidden="true"
            className="absolute -top-[5px] block h-[5px] w-28 rounded-t-md bg-brand-500 sm:w-40"
          />

          <div className="flex flex-col gap-5 py-5 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:py-6">
            <ul className="grid grid-cols-3 gap-3 sm:gap-6 lg:flex lg:gap-12">
              {PROOF.map(({ icon: Icon, title, detail }, i) => (
                <li
                  key={detail}
                  style={{ '--hero-card-index': i } as CSSProperties}
                  className="flex animate-hero-card flex-col items-center gap-2 text-center sm:flex-row sm:gap-3 sm:text-left"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-500 text-white ring-4 ring-brand-50 sm:h-12 sm:w-12"
                  >
                    <Icon size={20} strokeWidth={1.75} />
                  </span>
                  <p className="font-secondary leading-tight">
                    <span className="block text-sm font-bold text-ink-800 sm:text-base">
                      {title}
                    </span>
                    <span className="block text-xs text-slate-600 sm:text-sm">{detail}</span>
                  </p>
                </li>
              ))}
            </ul>

            <div className="flex flex-col items-center gap-1 border-t border-plaster-200 pt-4 lg:items-end lg:border-t-0 lg:pt-0">
              <a
                href={contact.phoneHref}
                className="inline-flex min-h-11 items-center gap-2.5 font-display text-2xl font-bold tracking-tight text-ink-800 transition-colors duration-150 hover:text-brand-500 sm:text-[1.75rem]"
              >
                <Phone aria-hidden="true" size={22} strokeWidth={2} className="text-brand-500" />
                <span className="tabular-nums">{contact.phoneDisplay}</span>
              </a>
              <p className="text-center font-secondary text-[0.75rem] text-slate-600 lg:text-right">
                *Final price depends on design, soil and site access. T&amp;C apply.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
