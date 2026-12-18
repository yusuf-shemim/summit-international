import Image from 'next/image'

const steps = [
  {
    title: 'Free consultation',
    body: 'We review your academic background, goals and budget, and explain the options honestly.',
  },
  {
    title: 'University shortlist',
    body: 'A tailored list of Italian universities and programmes, with deadlines and entry requirements.',
  },
  {
    title: 'Applications & documents',
    body: 'We prepare, check and submit every application alongside you, with nothing missed.',
  },
  {
    title: 'Scholarships & pre-enrolment',
    body: 'DSU and university scholarship applications, plus your Universitaly pre-enrolment.',
  },
  {
    title: 'Visa & departure',
    body: 'Embassy preparation, accommodation and a pre-departure briefing before you fly to Italy.',
  },
]

export function Process() {
  return (
    <section id="process" className="scroll-mt-20">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 py-20 md:py-28 lg:grid-cols-2 lg:gap-20">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <p className="font-heading text-xs font-semibold tracking-[0.3em] text-gold uppercase">
              How it works
            </p>
            <h2 className="font-heading text-3xl leading-tight font-semibold text-balance md:text-4xl">
              Five clear steps to the top.
            </h2>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
            <Image
              src="/images/consultation.png"
              alt="A Summit International counsellor reviewing application documents with a student"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
        <ol className="relative flex flex-col gap-10 border-l border-gold/50 pl-8 lg:mt-24">
          {steps.map((step, index) => (
            <li key={step.title} className="relative flex flex-col gap-2">
              <span
                className="absolute top-0 -left-[3.05rem] flex size-9 items-center justify-center rounded-full border border-gold bg-background font-heading text-sm font-semibold text-gold"
                aria-hidden="true"
              >
                {index + 1}
              </span>
              <h3 className="font-heading text-lg font-semibold">
                <span className="sr-only">{`Step ${index + 1}: `}</span>
                {step.title}
              </h3>
              <p className="leading-relaxed text-muted-foreground">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
