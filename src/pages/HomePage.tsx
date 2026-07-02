import { Helmet } from 'react-helmet-async'
import { Hero } from '@/components/sections/Hero'
import { Trust } from '@/components/sections/Trust'
import { HowItWorks } from '@/components/sections/HowItWorks'
import { RoiCalculator } from '@/components/sections/RoiCalculator'
import { Integrations } from '@/components/sections/Integrations'
import { VideoSection } from '@/components/sections/VideoSection'
import { Industries } from '@/components/sections/Industries'
import { WhyForgeAI } from '@/components/sections/WhyForgeAI'
import { Testimonials } from '@/components/sections/Testimonials'
import { CTA } from '@/components/sections/CTA'

export default function HomePage() {
  return (
    <>
      <Helmet>
        <title>Forge AI — AI Automation That Saves Time, Cuts Costs & Delivers Real ROI</title>
        <meta
          name="description"
          content="Forge AI builds custom AI automation systems that eliminate repetitive work and deliver measurable ROI. Business AI consulting and workflow automation for South African companies."
        />
        <link rel="canonical" href="https://r4v3n-wbho.github.io/forge-ai/" />
      </Helmet>

      <Hero />
      <Trust />
      <HowItWorks />
      <RoiCalculator />
      <Integrations />
      <VideoSection />
      <Industries />
      <WhyForgeAI />
      <Testimonials />
      <CTA />
    </>
  )
}
