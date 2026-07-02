import { Quote, Star } from 'lucide-react'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Reveal } from '@/lib/reveal'
import { testimonials } from '@/data/testimonials'
import { SECTION_IDS } from '@/data/site'

/** Fixed 5-star rating row shown at the top of every testimonial card. */
function StarRating() {
  return (
    <div className="flex items-center gap-1" aria-label="Rated 5 out of 5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-forge-500 text-forge-500" aria-hidden />
      ))}
    </div>
  )
}

export function Testimonials() {
  return (
    <Section id={SECTION_IDS.testimonials} variant="muted">
      <SectionHeading
        eyebrow="Testimonials"
        title="Results our clients talk about"
        description="Real feedback from the businesses we work with — measured in hours saved, faster responses and quicker payback."
      />

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:mt-16">
        {testimonials.map((testimonial, index) => (
          <Reveal
            key={`${testimonial.name}-${index}`}
            delay={((index % 3) + 1) as 1 | 2 | 3}
          >
            <Card className="flex h-full flex-col">
              <StarRating />

              <blockquote className="mt-4 flex-1">
                <Quote className="mb-3 h-6 w-6 text-forge-500/40" aria-hidden />
                <p className="leading-relaxed text-foreground">{testimonial.quote}</p>
              </blockquote>

              {testimonial.result ? (
                <div className="mt-5">
                  <Badge variant="success">{testimonial.result}</Badge>
                </div>
              ) : null}

              <figcaption className="mt-auto flex items-center gap-3 border-t border-border pt-4">
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy-900 text-sm font-semibold text-white"
                  aria-hidden
                >
                  {testimonial.initials}
                </span>
                <span className="min-w-0">
                  <span className="block truncate font-semibold text-foreground">
                    {testimonial.name}
                  </span>
                  <span className="block truncate text-sm text-muted-foreground">
                    {testimonial.role}, {testimonial.company}
                  </span>
                </span>
              </figcaption>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
