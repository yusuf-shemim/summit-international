import Image from 'next/image'
import { Phone } from 'lucide-react'
import { PHONE_DISPLAY, PHONE_TEL } from '@/lib/contact'
import { TricoloreStripe } from '@/components/italy-flag'

const links = [
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'Process' },
  { href: '#scholarships', label: 'Scholarships' },
  { href: '#stories', label: 'Stories' },
  { href: '#faq', label: 'FAQ' },
]

export function Logo() {
  return (
    <a href="#top" className="flex items-center gap-3" aria-label="Summit International home">
      <Image
        src="/images/summit-mark.png"
        alt=""
        width={1577}
        height={663}
        className="h-8 w-auto"
        priority
      />
      <span className="flex flex-col leading-none">
        <span className="font-heading text-base font-semibold tracking-[0.22em]">SUMMIT</span>
        <span className="font-heading text-[0.6rem] font-medium tracking-[0.42em] text-muted-foreground">
          INTERNATIONAL
        </span>
      </span>
    </a>
  )
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur">
      <TricoloreStripe />
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-4">
        <Logo />
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm font-medium text-muted-foreground">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition-colors hover:text-foreground">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href={PHONE_TEL}
          className="flex shrink-0 items-center gap-2 rounded-full whitespace-nowrap bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <Phone className="size-4 text-gold-light" aria-hidden="true" />
          <span className="hidden sm:inline">{PHONE_DISPLAY}</span>
          <span className="sm:hidden">Call us</span>
        </a>
      </div>
    </header>
  )
}
