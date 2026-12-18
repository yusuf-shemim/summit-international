import { MessageCircle, Phone } from 'lucide-react'
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from '@/lib/contact'
import { Logo } from '@/components/site-header'

export function ContactFooter() {
  return (
    <footer id="contact" className="scroll-mt-20 bg-card">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-5 py-20 text-center md:py-28">
        <p className="font-heading text-xs font-semibold tracking-[0.3em] text-gold uppercase">Start today</p>
        <h2 className="max-w-2xl font-heading text-3xl leading-tight font-semibold text-balance md:text-5xl">
          Talk to a Summit counsellor about studying in Italy.
        </h2>
        <p className="max-w-xl leading-relaxed text-muted-foreground">
          Your first consultation is free. Tell us where you are, and we will map the route to where you want to
          be.
        </p>
        <div className="flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <a
            href={PHONE_TEL}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <Phone className="size-4 text-gold-light" aria-hidden="true" />
            {`Call ${PHONE_DISPLAY}`}
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-primary/25 px-6 py-3.5 text-sm font-semibold transition-colors hover:border-gold hover:text-gold"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            WhatsApp us
          </a>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-muted-foreground md:flex-row">
          <Logo />
          <p>{`© ${new Date().getFullYear()} Summit International. Student recruitment & consultancy for Italy.`}</p>
        </div>
      </div>
    </footer>
  )
}
