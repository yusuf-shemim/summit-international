import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { ItalyCities } from '@/components/italy-cities'
import { Services } from '@/components/services'
import { Process } from '@/components/process'
import { WhyItaly } from '@/components/why-italy'
import { Scholarships } from '@/components/scholarships'
import { SuccessStories } from '@/components/success-stories'
import { Faq } from '@/components/faq'
import { ContactFooter } from '@/components/contact-footer'

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <ItalyCities />
        <Services />
        <Process />
        <WhyItaly />
        <Scholarships />
        <SuccessStories />
        <Faq />
      </main>
      <ContactFooter />
    </>
  )
}
