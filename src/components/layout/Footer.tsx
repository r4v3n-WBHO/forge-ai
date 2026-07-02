import { Link } from 'react-router-dom'
import { Linkedin, Youtube, Mail } from 'lucide-react'
import { site, footerNav } from '@/data/site'
import { Container } from '@/components/ui/Container'
import { BrandLogo } from './BrandLogo'

/** Internal routes start with "/"; everything else is an on-page anchor. */
function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  const className =
    'text-sm text-navy-300 transition-colors hover:text-white'
  if (href.startsWith('/')) {
    return (
      <Link to={href} className={className}>
        {children}
      </Link>
    )
  }
  return (
    <a href={href} className={className}>
      {children}
    </a>
  )
}

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer id="site-footer" className="bg-navy-950 text-navy-100">
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          {/* Brand + social */}
          <div className="max-w-sm">
            <BrandLogo variant="onDark" />
            <p className="mt-4 text-sm leading-relaxed text-navy-300">
              {site.description}
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={site.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Forge AI on LinkedIn"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-navy-700 text-navy-200 transition-colors hover:border-forge-500 hover:text-forge-400"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href={site.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Forge AI on YouTube"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-navy-700 text-navy-200 transition-colors hover:border-forge-500 hover:text-forge-400"
              >
                <Youtube className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${site.email}`}
                aria-label="Email Forge AI"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-navy-700 text-navy-200 transition-colors hover:border-forge-500 hover:text-forge-400"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Nav columns */}
          {footerNav.map((col) => (
            <div key={col.heading}>
              <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-navy-400">
                {col.heading}
              </h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <FooterLink href={link.href}>{link.label}</FooterLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-navy-800 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-navy-400">
            © {year} {site.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="text-xs text-navy-400 transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <a
              href={`mailto:${site.email}`}
              className="text-xs text-navy-400 transition-colors hover:text-white"
            >
              {site.email}
            </a>
          </div>
        </div>
      </Container>
    </footer>
  )
}
