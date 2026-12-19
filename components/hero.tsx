import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { PHONE_TEL, WHATSAPP_URL } from '@/lib/contact'
import { ItalyFlag } from '@/components/italy-flag'

const passFields = [
  { label: 'Passenger', value: 'Future student' },
  { label: 'Class', value: 'Scholarship' },
  { label: 'Gate', value: 'University admission' },
  { label: 'Boarding', value: 'Intake 2027/28' },
]

function BoardingPass() {
  return (
    <div
      className="rise w-full max-w-sm overflow-hidden rounded-xl border border-border bg-background shadow-xl shadow-primary/10"
      style={{ animationDelay: '450ms' }}
    >
      <div className="flex items-center justify-between bg-primary px-5 py-3 text-primary-foreground">
        <span className="font-heading text-[0.65rem] font-semibold tracking-[0.3em]">BOARDING PASS</span>
        <span className="font-heading text-[0.65rem] tracking-[0.3em] text-gold-light">SUMMIT</span>
      </div>
      <div className="flex items-center justify-between gap-4 px-5 pt-5">
        <div>
          <p className="font-heading text-3xl font-semibold">ADD</p>
          <p className="text-xs text-muted-foreground">Addis Ababa</p>
        </div>
        <div className="pass-track relative h-6 flex-1" aria-hidden="true">
          <span className="absolute inset-x-0 top-1/2 border-t border-dashed border-gold" />
          <span className="pass-plane">
            <span className="pass-plane-flip block">
              <Image src="/images/summit-plane.png" alt="" width={214} height={156} className="h-4 w-auto rotate-[30deg]" />
            </span>
          </span>
        </div>
        <div className="flex flex-col items-end">
          <p className="font-heading text-3xl font-semibold">ITA</p>
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <ItalyFlag className="h-2.5 w-4" />
            Italy
          </p>
        </div>
      </div>
      <dl className="grid grid-cols-2 gap-x-4 gap-y-3 px-5 py-5">
        {passFields.map((field) => (
          <div key={field.label}>
            <dt className="font-heading text-[0.6rem] tracking-[0.25em] text-muted-foreground uppercase">
              {field.label}
            </dt>
            <dd className="text-sm font-medium">{field.value}</dd>
          </div>
        ))}
      </dl>
      <div className="relative border-t border-dashed border-border px-5 py-3">
        <p className="text-xs text-muted-foreground">Guided end to end by Summit International counsellors.</p>
      </div>
    </div>
  )
}

export function Hero() {
  return (
    <section id="top" className="mx-auto grid max-w-6xl gap-12 px-5 pt-12 pb-20 md:pt-20 lg:grid-cols-12 lg:gap-10">
      <div className="flex flex-col justify-center gap-8 lg:col-span-6">
        <p className="rise flex items-center gap-3 font-heading text-xs font-semibold tracking-[0.3em] text-gold uppercase">
          <ItalyFlag wave />
          Study in Italy consultancy
        </p>
        <div className="flight-track relative overflow-x-clip py-2">
          <h1
            className="rise font-heading text-4xl leading-tight font-semibold text-balance md:text-6xl md:leading-[1.05]"
            style={{ animationDelay: '100ms' }}
          >
            Your climb to an Italian university starts here.
          </h1>
          <div className="title-plane" aria-hidden="true">
            <div className="title-plane-y">
              <Image
                src="/images/summit-plane.png"
                alt=""
                width={214}
                height={156}
                className="title-plane-bank h-7 w-auto md:h-10"
              />
            </div>
          </div>
        </div>
        <p
          className="rise max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground"
          style={{ animationDelay: '200ms' }}
        >
          Summit International guides students from the first conversation to the first lecture in Italy:
          choosing the right programme, completing every application, securing scholarships and preparing
          for your visa.
        </p>
        <div className="rise flex flex-col gap-3 sm:flex-row" style={{ animationDelay: '300ms' }}>
          <a
            href={PHONE_TEL}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Book a free consultation
            <ArrowRight className="size-4 text-gold-light" aria-hidden="true" />
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-primary/25 px-6 py-3.5 text-sm font-semibold transition-colors hover:border-gold hover:text-gold"
          >
            Message us on WhatsApp
          </a>
        </div>
      </div>

      <div className="relative lg:col-span-6">
        <div className="rise relative aspect-[4/5] overflow-hidden rounded-2xl" style={{ animationDelay: '150ms' }}>
          <Image
            src="/images/hero-bologna.png"
            alt="International students walking beneath the historic porticoes of an Italian university city"
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="-mt-24 flex justify-center px-4 sm:justify-start lg:absolute lg:bottom-8 lg:-left-16 lg:mt-0 lg:px-0">
          <BoardingPass />
        </div>
      </div>
    </section>
  )
}
