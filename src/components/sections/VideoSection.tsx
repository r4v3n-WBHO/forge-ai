import { useState } from 'react'
import { Play, Youtube } from 'lucide-react'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/lib/reveal'
import { cn } from '@/lib/utils'
import { site, SECTION_IDS } from '@/data/site'

export function VideoSection() {
  const [isPlaying, setIsPlaying] = useState(false)

  return (
    <Section id={SECTION_IDS.watch} variant="contrast">
      <SectionHeading
        eyebrow="See it in action"
        title="Watch AI Transform Real Businesses"
        description="Every week we build practical AI systems for real businesses and show exactly how much time and money they save."
        titleClassName="text-white"
        descriptionClassName="text-navy-200"
      />

      <Reveal className="mx-auto mt-12 flex max-w-3xl flex-col items-center gap-6 sm:mt-14">
        <div className="aspect-video w-full overflow-hidden rounded-2xl shadow-lift ring-1 ring-white/10">
          {isPlaying ? (
            <iframe
              src={`https://www.youtube.com/embed/${site.youtube.latestVideoId}?autoplay=1`}
              title="Forge AI — latest build"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
              className="h-full w-full border-0"
            />
          ) : (
            <button
              type="button"
              onClick={() => setIsPlaying(true)}
              aria-label="Play video"
              className={cn(
                'group relative flex h-full w-full items-center justify-center overflow-hidden',
                'bg-gradient-to-br from-navy-800 via-navy-900 to-navy-950',
                'transition-all duration-300 ease-spring',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forge-500 focus-visible:ring-inset',
              )}
            >
              {/* Decorative ambient glow behind the play button */}
              <span
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-forge-500/20 blur-3xl transition-colors duration-300 group-hover:bg-forge-500/30"
              />
              {/* Subtle bottom vignette for depth */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_120%,transparent_40%,rgb(0_0_0/0.35))]"
              />

              <span className="relative flex flex-col items-center gap-5">
                <span
                  aria-hidden
                  className={cn(
                    'flex h-20 w-20 items-center justify-center rounded-full bg-forge-500 text-white shadow-glow',
                    'transition-transform duration-300 ease-spring group-hover:scale-110 group-active:scale-95 sm:h-24 sm:w-24',
                  )}
                >
                  <Play className="ml-1 h-8 w-8 fill-current sm:h-10 sm:w-10" />
                </span>
                <span className="text-sm font-semibold uppercase tracking-[0.18em] text-navy-100 sm:text-base">
                  Watch the latest build
                </span>
              </span>
            </button>
          )}
        </div>

        <Button
          href={site.youtube.channelUrl}
          target="_blank"
          rel="noopener noreferrer"
          variant="inverse"
          iconLeft={<Youtube className="h-5 w-5" aria-hidden />}
        >
          Watch more on YouTube
        </Button>
      </Reveal>
    </Section>
  )
}
