import Image from 'next/image'
import { ItalyFlag } from '@/components/italy-flag'

const reasons = [
  {
    title: 'Centuries of academic heritage',
    body: 'Home to the world’s oldest university, Bologna, and many globally ranked public universities.',
  },
  {
    title: 'Programmes taught in English',
    body: 'Hundreds of bachelor’s and master’s degrees with no Italian required to apply.',
  },
  {
    title: 'Affordable, scholarship-friendly',
    body: 'Income-based tuition at public universities and generous regional scholarships.',
  },
  {
    title: 'A gateway to Europe',
    body: 'Study in the Schengen area, with post-study opportunities across the EU.',
  },
]

export function WhyItaly() {
  return (
    <section className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:py-28 lg:grid-cols-2 lg:items-center lg:gap-20">
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl lg:order-2">
          <Image
            src="/images/italy-flag-university.png"
            alt="The Italian flag flying above the facade of a historic Italian university"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <p className="flex items-center gap-3 font-heading text-xs font-semibold tracking-[0.3em] text-gold uppercase">
              <ItalyFlag wave />
              Why Italy
            </p>
            <h2 className="font-heading text-3xl leading-tight font-semibold text-balance md:text-4xl">
              World-class degrees, la dolce vita included.
            </h2>
          </div>
          <ul className="grid gap-6 sm:grid-cols-2">
            {reasons.map((reason) => (
              <li key={reason.title} className="flex flex-col gap-2 border-t-2 border-gold/40 pt-4">
                <h3 className="font-heading font-semibold">{reason.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{reason.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
