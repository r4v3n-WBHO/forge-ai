import { Helmet } from 'react-helmet-async'
import { ArrowLeft, CalendarClock } from 'lucide-react'
import { Section } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'
import { site } from '@/data/site'

/** Generic scaffold for future content pages (About, Blog, Pricing, ...). */
export default function PlaceholderPage({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description: string
}) {
  return (
    <>
      <Helmet>
        <title>{title} — Forge AI</title>
        <meta name="description" content={description} />
      </Helmet>
      <Section className="flex min-h-[70vh] items-center">
        <div className="mx-auto flex max-w-xl flex-col items-center text-center">
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">{title}</h1>
          <p className="mt-4 text-lg text-muted-foreground">{description}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button to="/" variant="outline" iconLeft={<ArrowLeft className="h-4 w-4" />}>
              Back to home
            </Button>
            <Button
              href={site.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              iconLeft={<CalendarClock className="h-4 w-4" />}
            >
              Book a Free Assessment
            </Button>
          </div>
        </div>
      </Section>
    </>
  )
}
