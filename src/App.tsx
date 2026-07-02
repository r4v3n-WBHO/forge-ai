import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import HomePage from './pages/HomePage'
import PlaceholderPage from './pages/PlaceholderPage'
import NotFound from './pages/NotFound'

/** Scroll to top on route change, but leave in-page anchor jumps alone. */
function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) return
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-navy-900 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>
      <ScrollManager />
      <Header />
      <main id="main" className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          {/* Future content pages — CMS/blog can slot straight in here. */}
          <Route
            path="/about"
            element={
              <PlaceholderPage
                eyebrow="Company"
                title="About Forge AI"
                description="Our story and the team behind your automations is coming soon."
              />
            }
          />
          <Route
            path="/case-studies"
            element={
              <PlaceholderPage
                eyebrow="Proof"
                title="Case Studies"
                description="Real builds with real numbers — detailed case studies are on the way."
              />
            }
          />
          <Route
            path="/blog"
            element={
              <PlaceholderPage
                eyebrow="Insights"
                title="Blog"
                description="Practical AI automation ideas and playbooks, publishing soon."
              />
            }
          />
          <Route
            path="/pricing"
            element={
              <PlaceholderPage
                eyebrow="Pricing"
                title="Pricing"
                description="Transparent, ROI-based pricing details are coming soon."
              />
            }
          />
          <Route
            path="/resources"
            element={
              <PlaceholderPage
                eyebrow="Resources"
                title="Resources & Templates"
                description="Guides, templates and tools to help you automate — coming soon."
              />
            }
          />
          <Route
            path="/privacy"
            element={
              <PlaceholderPage
                eyebrow="Legal"
                title="Privacy Policy"
                description="Our full privacy policy will be published here before launch."
              />
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
