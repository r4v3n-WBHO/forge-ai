import { Helmet } from 'react-helmet-async'
import { Section } from '@/components/ui/Section'
import { site } from '@/data/site'

/**
 * Starter POPIA-aware privacy policy. Replace the [bracketed] details with the
 * registered company information and have it reviewed before relying on it.
 */
export default function PrivacyPolicy() {
  return (
    <>
      <Helmet>
        <title>Privacy Policy — Forge AI</title>
        <meta
          name="description"
          content="How Forge AI collects, uses and protects your information, in line with South Africa's POPIA."
        />
      </Helmet>

      <Section>
        <div className="mx-auto max-w-prose">
          <span className="eyebrow">Legal</span>
          <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">Privacy Policy</h1>
          <p className="mt-3 text-sm text-muted-foreground">Last updated: [Month YYYY]</p>

          <div className="mt-8 flex flex-col gap-8 text-base leading-relaxed text-muted-foreground [&_h2]:mt-2 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-foreground [&_a]:text-forge-700 [&_a]:underline dark:[&_a]:text-forge-400">
            <p>
              This policy explains how {site.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) collects,
              uses and protects personal information, in line with the Protection of Personal
              Information Act, 2013 (POPIA). It applies to this website and to the services we
              provide to clients.
            </p>

            <section className="flex flex-col gap-3">
              <h2>Who we are</h2>
              <p>
                {site.name} is a South African AI consulting and automation business
                [registered as [Registered Company Name], registration number [reg no], based in
                [City], South Africa]. You can reach us at{' '}
                <a href={`mailto:${site.email}`}>{site.email}</a>.
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <h2>Information we collect</h2>
              <p>
                When you contact us or book an assessment we collect the details you provide — such
                as your name, email address, phone number, company and what you tell us about your
                business needs. When you use this website we may collect standard technical data
                (such as pages visited and approximate location) to keep the site secure and improve
                it.
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <h2>How we use your information</h2>
              <p>
                We use your information to respond to enquiries, prepare and deliver your free
                assessment, provide our services, and communicate with you about your project. We do
                not sell your personal information, and we do not use client data to train public AI
                models.
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <h2>How we protect it</h2>
              <p>
                We apply appropriate technical and organisational measures to safeguard the
                information you share with us, limit access to those who need it, and are happy to
                sign a non-disclosure agreement before reviewing any of your systems or data.
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <h2>Sharing and third parties</h2>
              <p>
                We only share information with service providers that help us operate (for example,
                scheduling and email tools), and we require them to protect it. We may disclose
                information where required by law.
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <h2>Your rights under POPIA</h2>
              <p>
                You have the right to ask what personal information we hold about you, to request
                that we correct or delete it, and to object to its processing. To exercise any of
                these rights, email us at <a href={`mailto:${site.email}`}>{site.email}</a>.
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <h2>Retention</h2>
              <p>
                We keep personal information only for as long as needed for the purposes above or as
                required by law, after which we securely delete or anonymise it.
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <h2>Changes to this policy</h2>
              <p>
                We may update this policy from time to time. The latest version will always be
                available on this page.
              </p>
            </section>

            <p className="text-sm">
              Questions about this policy? Email{' '}
              <a href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
          </div>
        </div>
      </Section>
    </>
  )
}
