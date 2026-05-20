'use client'

import ExecNavbar from './components/landing/exec-navbar'
import ExecHero from './components/landing/exec-hero'
import ExecServices from './components/landing/exec-services'
import ExecHowItWorks from './components/landing/exec-how-it-works'
import ExecTargets from './components/landing/exec-targets'
import ExecFAQ from './components/landing/exec-faq'
import ExecPartners from './components/landing/exec-partners'
import ExecCTA from './components/landing/exec-cta'
import ExecFooter from './components/landing/exec-footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <ExecNavbar />
      <ExecHero />
      <ExecServices />
      <ExecHowItWorks />
      <ExecTargets />
      <ExecFAQ />
      <ExecPartners />
      <ExecCTA />
      <ExecFooter />
    </main>
  )
}
