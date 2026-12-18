import { Award, FileCheck2, GraduationCap, House, MessagesSquare, Stamp } from 'lucide-react'

const services = [
  {
    icon: GraduationCap,
    title: 'Italy student recruitment',
    body: 'We match you with Italian universities and English-taught bachelor’s and master’s programmes that fit your grades, goals and budget.',
  },
  {
    icon: FileCheck2,
    title: 'Complete application support',
    body: 'Statements of purpose, CVs, recommendation letters, document translation and legalisation, and every university portal handled with you.',
  },
  {
    icon: Award,
    title: 'Scholarship guidance',
    body: 'Step-by-step help with regional DSU scholarships, university fee waivers and merit awards, including the ISEE and income documents they require.',
  },
  {
    icon: MessagesSquare,
    title: 'One-to-one consultation',
    body: 'Honest advice on programmes, cities, costs and career paths, so you choose with confidence before paying a single application fee.',
  },
  {
    icon: Stamp,
    title: 'Pre-enrolment & visa',
    body: 'Universitaly pre-enrolment, embassy appointments, financial proof and interview preparation for your Italian study visa.',
  },
  {
    icon: House,
    title: 'Arrival & settling in',
    body: 'Accommodation search, codice fiscale, residence permit (permesso di soggiorno) and a pre-departure briefing before you fly.',
  },
]

export function Services() {
  return (
    <section id="services" className="scroll-mt-20 border-t border-border bg-card">
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <div className="flex flex-col gap-4 md:max-w-2xl">
          <p className="font-heading text-xs font-semibold tracking-[0.3em] text-gold uppercase">What we do</p>
          <h2 className="font-heading text-3xl leading-tight font-semibold text-balance md:text-4xl">
            Everything between your decision and your arrival.
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            One team, one point of contact, through every stage of studying in Italy.
          </p>
        </div>
        <ul className="mt-14 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, body }) => (
            <li key={title} className="flex flex-col gap-4 bg-background p-8">
              <Icon className="size-6 text-gold" aria-hidden="true" />
              <h3 className="font-heading text-lg font-semibold">{title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
