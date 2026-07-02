import { Helmet } from 'react-helmet-async'
import { Home } from 'lucide-react'
import { Section } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>Page not found — Forge AI</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <Section className="flex min-h-[70vh] items-center">
        <div className="mx-auto flex max-w-lg flex-col items-center text-center">
          <span className="font-display text-6xl font-bold text-forge-500">404</span>
          <h1 className="mt-4 text-3xl font-semibold sm:text-4xl">This page took a wrong turn</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            The page you’re looking for doesn’t exist or has moved.
          </p>
          <Button to="/" className="mt-8" iconLeft={<Home className="h-4 w-4" />}>
            Back to home
          </Button>
        </div>
      </Section>
    </>
  )
}
