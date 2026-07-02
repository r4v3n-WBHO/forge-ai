import { ArrowRight, Mail } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Section } from '@/components/ui/Section'
import { Reveal } from '@/lib/reveal'
import { site, SECTION_IDS } from '@/data/site'

/**
 * Final conversion section — a dark navy band that funnels the visitor into a
 * booked discovery call. A single, soft forge-orange glow sits behind the
 * content for warmth without visual noise.
 */
export function CTA() {
  return (
    <Section id={SECTION_IDS.contact} variant="contrast" className="overflow-hidden">
      {/* Decorative glow — purely visual, kept subtle and non-interactive. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-0 flex items-center justify-center"
      >
        <div className="h-72 w-72 rounded-full bg-forge-500/20 blur-[120px] sm:h-96 sm:w-96" />
      </div>

      <Reveal className="relative z-10 mx-auto max-w-2xl text-center">
        <h2 className="font-display text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
          Let&apos;s Find the Biggest Opportunity in Your Business.
        </h2>
        <p className="mt-5 text-lg text-navy-200">
          Book a free consultation and we&apos;ll identify where AI can save your business the most
          time and money.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Button
            size="lg"
            href={site.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            iconRight={<ArrowRight className="h-5 w-5" aria-hidden />}
          >
            {site.ctaLabel}
          </Button>
          <Button
            variant="inverse"
            size="lg"
            href={`mailto:${site.email}`}
            iconLeft={<Mail className="h-5 w-5" aria-hidden />}
          >
            Email Us
          </Button>
        </div>
        <p className="mt-5 text-sm text-navy-300">{site.ctaBlurb}</p>
      </Reveal>
    </Section>
  )
}
