'use client'

import { Award, Phone } from 'lucide-react'
import {
  useEffect,
  useRef,
  useState,
  type ComponentType,
  type CSSProperties,
  type ReactNode,
} from 'react'

import { contact, site } from '@/content'
import { cn } from '@/lib/utils/cn'

/**
 * Shared pieces of the light page heroes (home, residential), so every hero
 * speaks the same visual language: an italic lead-in, a navy headline, the
 * rate slip, a trust seal on the photo and the proof strip at its foot.
 */

/**
 * Counts up from zero once the figure scrolls into view. The server renders the
 * final number, so no-JS visitors, crawlers and reduced-motion visitors all get
 * the real figure. Plain rAF — no motion library for one integer.
 */
export function StatNumber({ value }: { value: number }) {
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

/** The italic magenta lead-in above a hero headline, ruled on both sides. */
export function HeroLeadIn({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-3 font-playfair text-2xl font-medium text-brand-500 italic sm:text-3xl">
      <span aria-hidden="true" className="h-px w-8 bg-brand-500/40 sm:w-12" />
      {children}
      <span aria-hidden="true" className="h-px w-8 bg-brand-500/40 sm:w-12" />
    </p>
  )
}

/** Rate slip: the offer the business runs on, the one solid card in the copy. */
export function HeroRateCard({ label = 'Turnkey packages' }: { label?: string }) {
  return (
    <div className="relative mt-7 flex animate-hero-support flex-col items-center gap-1 rounded-2xl border border-plaster-200 bg-white px-8 py-4 shadow-lift sm:flex-row sm:gap-6 sm:px-9 sm:py-5">
      <p className="font-secondary text-sm leading-snug font-medium text-slate-600 sm:text-left">
        {label}
        <br className="hidden sm:block" /> starting from
      </p>
      <span aria-hidden="true" className="hidden h-12 w-px bg-plaster-200 sm:block" />
      <p className="flex items-baseline gap-2 font-display">
        <span className="text-[clamp(2.75rem,5vw,4rem)] leading-none font-bold tracking-tight text-brand-500 tabular-nums">
          ₹{site.baseRateSqft.toLocaleString('en-IN')}
          <sup className="ml-0.5 align-super text-[0.4em] font-semibold">*</sup>
        </span>
        <span className="text-lg font-semibold text-ink-800 sm:text-xl">/ sq ft</span>
      </p>
    </div>
  )
}

/**
 * Trust seal for the bottom right of a hero photo. Place it inside the photo's
 * relative box. Aligned to the header's right edge, nudged up to 6rem further
 * right where the screen is wider than the container, and lifted clear of the
 * proof strip, which overlaps the photo's foot by 2.5vw. Shown from lg up: on
 * narrower screens it would cover the subject.
 */
export function HeroTrustSeal() {
  return (
    <div className="absolute inset-x-0 bottom-[calc(2.5vw+1.5rem)] z-10 mx-auto hidden max-w-[1240px] animate-hero-support justify-end px-12 lg:flex">
      <div className="flex translate-x-[min(6rem,max(0px,calc((100vw_-_1240px)/2)))] items-center gap-3 rounded-2xl bg-white/95 py-2.5 pr-5 pl-2.5 shadow-lift backdrop-blur-sm">
        <span
          aria-hidden="true"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-500 text-white ring-4 ring-brand-100"
        >
          <Award size={20} strokeWidth={1.75} />
        </span>
        <p className="font-secondary text-sm leading-snug font-semibold text-ink-800">
          Tumakuru&rsquo;s trusted
          <br />
          construction company
        </p>
      </div>
    </div>
  )
}

export type HeroProof = {
  icon: ComponentType<{ size?: number; strokeWidth?: number; 'aria-hidden'?: boolean }>
  title: ReactNode
  detail: string
}

/** The strip along the bottom of a hero, laid over the photo's foot: proof first, then the phone number. */
export function HeroProofStrip({
  items,
  className,
}: {
  items: readonly HeroProof[]
  className?: string
}) {
  return (
    <div
      className={cn(
        'relative z-10 -mt-6 border-t-2 border-ink-800 bg-white sm:-mt-[2.5vw]',
        className,
      )}
    >
      <div className="mx-auto max-w-[1240px] px-5 md:px-8 lg:px-12">
        {/* The magenta tab riding the navy rule, left — the banner's accent. */}
        <span
          aria-hidden="true"
          className="absolute -top-[5px] block h-[5px] w-28 rounded-t-md bg-brand-500 sm:w-40"
        />

        <div className="flex flex-col gap-5 py-5 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:py-6">
          <ul className="grid grid-cols-3 gap-3 sm:gap-6 lg:flex lg:gap-12">
            {items.map(({ icon: Icon, title, detail }, i) => (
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
                  <span className="block text-sm font-bold text-ink-800 sm:text-base">{title}</span>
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
  )
}
