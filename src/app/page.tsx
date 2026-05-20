'use client'

import { useState, useEffect, useCallback } from 'react'
import { AnimatePresence } from 'framer-motion'
import ExecNavbar from './components/landing/exec-navbar'
import ExecHero from './components/landing/exec-hero'
import ServiceMarquee from './components/landing/service-marquee'
import ExecServices from './components/landing/exec-services'
import ExecHowItWorks from './components/landing/exec-how-it-works'
import ExecTargets from './components/landing/exec-targets'
import ExecFAQ from './components/landing/exec-faq'
import ExecPartners from './components/landing/exec-partners'
import ExecCTA from './components/landing/exec-cta'
import ExecFooter from './components/landing/exec-footer'
import WhatsAppButton from './components/landing/whatsapp-button'
import GdprBanner from './components/landing/gdpr-banner'
import ChatDemo from './components/landing/chat-demo'

// Sub-pages
import PageCheckin from './components/pages/products/page-checkin'
import PageBaggage from './components/pages/products/page-baggage'
import PageBiometrics from './components/pages/products/page-biometrics'
import PagePayments from './components/pages/products/page-payments'
import PageCarRental from './components/pages/products/page-car-rental'
import PageInfosVols from './components/pages/products/page-infos-vols'
import PageDutyFree from './components/pages/products/page-duty-free'
import PageRestauration from './components/pages/products/page-restauration'
import PageTransfert from './components/pages/products/page-transfert'
import PageSalonVip from './components/pages/products/page-salon-vip'
import PageHotel from './components/pages/products/page-hotel'
import PageTourisme from './components/pages/products/page-tourisme'
import PageAbout from './components/pages/company/page-about'
import PageCareers from './components/pages/company/page-careers'
import PageBlog from './components/pages/company/page-blog'
import PagePress from './components/pages/company/page-press'
import PagePartnersPage from './components/pages/company/page-partners'
import PageDevenirPartenaire from './components/pages/company/page-devenir-partenaire'
import PageHelp from './components/pages/support/page-help'
import PageApiDocs from './components/pages/support/page-api-docs'
import PageStatus from './components/pages/support/page-status'
import PageCommunity from './components/pages/support/page-community'
import PageContactPage from './components/pages/support/page-contact-page'
import PagePrivacy from './components/pages/legal/page-privacy'
import PageTerms from './components/pages/legal/page-terms'
import PageCookies from './components/pages/legal/page-cookies'
import PageGdpr from './components/pages/legal/page-gdpr'
import PageLicenses from './components/pages/legal/page-licenses'
import PageLogin from './components/pages/page-login'

export type PageId = 'landing' | 'chat' |
  'checkin' | 'baggage' | 'biometrics' | 'payments' | 'car-rental' |
  'infos-vols' | 'duty-free' | 'restauration' | 'transfert' | 'salon-vip' | 'hotel' | 'tourisme' |
  'about' | 'careers' | 'blog' | 'press' | 'partners-page' | 'devenir-partenaire' |
  'help' | 'api-docs' | 'status' | 'community' | 'contact-page' |
  'privacy' | 'terms' | 'cookies' | 'gdpr' | 'licenses' | 'login'

const pageComponents: Record<Exclude<PageId, 'landing'>, React.ComponentType> = {
  'chat': ChatDemo,
  'checkin': PageCheckin,
  'baggage': PageBaggage,
  'biometrics': PageBiometrics,
  'payments': PagePayments,
  'car-rental': PageCarRental,
  'infos-vols': PageInfosVols,
  'duty-free': PageDutyFree,
  'restauration': PageRestauration,
  'transfert': PageTransfert,
  'salon-vip': PageSalonVip,
  'hotel': PageHotel,
  'tourisme': PageTourisme,
  'about': PageAbout,
  'careers': PageCareers,
  'blog': PageBlog,
  'press': PagePress,
  'partners-page': PagePartnersPage,
  'devenir-partenaire': PageDevenirPartenaire,
  'help': PageHelp,
  'api-docs': PageApiDocs,
  'status': PageStatus,
  'community': PageCommunity,
  'contact-page': PageContactPage,
  'privacy': PagePrivacy,
  'terms': PageTerms,
  'cookies': PageCookies,
  'gdpr': PageGdpr,
  'licenses': PageLicenses,
  'login': PageLogin,
}

export default function Home() {
  const [currentPage, setCurrentPage] = useState<PageId>('landing')

  // Listen for custom navigate events from sub-pages
  useEffect(() => {
    const handler = (e: Event) => {
      const customEvent = e as CustomEvent<{ page: PageId }>
      if (customEvent.detail?.page) {
        setCurrentPage(customEvent.detail.page)
        window.scrollTo({ top: 0 })
      }
    }
    window.addEventListener('navigate', handler)
    return () => window.removeEventListener('navigate', handler)
  }, [])

  const navigateTo = useCallback((page: PageId) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0 })
  }, [])

  // Expose navigateTo globally for footer links
  useEffect(() => {
    ;(window as unknown as Record<string, unknown>).__aeroassist_navigate = navigateTo
    return () => {
      delete (window as unknown as Record<string, unknown>).__aeroassist_navigate
    }
  }, [navigateTo])

  // Render sub-page
  if (currentPage !== 'landing') {
    const PageComponent = pageComponents[currentPage]
    if (PageComponent) {
      return (
        <main className="min-h-screen">
          <AnimatePresence mode="wait">
            <PageComponent key={currentPage} />
          </AnimatePresence>
        </main>
      )
    }
  }

  // Render landing page
  return (
    <main className="min-h-screen">
      <ExecNavbar />
      <ExecHero />
      <ServiceMarquee />
      <ExecServices />
      <ExecHowItWorks />
      <ExecTargets />
      <ExecFAQ />
      <ExecPartners />
      <ExecCTA />
      <ExecFooter />
      <WhatsAppButton />
      <GdprBanner />
    </main>
  )
}
