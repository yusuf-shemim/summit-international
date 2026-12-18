import { Plus } from 'lucide-react'

const faqs = [
  {
    q: 'Do I need to speak Italian to study in Italy?',
    a: 'No. Many Italian universities offer full bachelor’s and master’s programmes taught in English. We help you find programmes that match your language level.',
  },
  {
    q: 'When should I start my application?',
    a: 'Ideally 9 to 12 months before the intake. Many Italian universities open applications between November and April for September starts, and scholarship deadlines often follow soon after.',
  },
  {
    q: 'Can you help me get a scholarship?',
    a: 'Yes. We guide you through regional DSU scholarships, university fee waivers and merit awards, including preparing the income and family documents they require.',
  },
  {
    q: 'Do you help with the student visa?',
    a: 'Yes. We support Universitaly pre-enrolment, embassy appointments, financial documents and interview preparation.',
  },
  {
    q: 'How do I get started?',
    a: 'Call or message us on WhatsApp to book a free consultation. We will review your profile and outline the best path forward.',
  },
]

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:py-28 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-4">
          <p className="font-heading text-xs font-semibold tracking-[0.3em] text-gold uppercase">Questions</p>
          <h2 className="font-heading text-3xl leading-tight font-semibold text-balance md:text-4xl">
            Frequently asked.
          </h2>
        </div>
        <div className="flex flex-col lg:col-span-8">
          {faqs.map((item) => (
            <details key={item.q} className="group border-b border-border py-5 first:border-t">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-heading font-semibold [&::-webkit-details-marker]:hidden">
                {item.q}
                <Plus
                  className="size-5 shrink-0 text-gold transition-transform group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
