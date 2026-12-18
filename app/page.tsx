import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { Services } from '@/components/services'
import { Process } from '@/components/process'
import { Scholarships } from '@/components/scholarships'
import { Faq } from '@/components/faq'
import { ContactFooter } from '@/components/contact-footer'

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Services />
        <Process />
        <Scholarships />
        <Faq />
      </main>
      <ContactFooter />
    </>
  )
}
