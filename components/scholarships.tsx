const scholarships = [
  {
    name: 'Regional DSU scholarships',
    body: 'Need-based support from Italian regions that can include a tuition waiver, a yearly stipend, meals and student housing.',
  },
  {
    name: 'University fee waivers',
    body: 'Many public universities reduce or waive tuition based on family income or academic merit.',
  },
  {
    name: 'Merit & government awards',
    body: 'Competitive awards from universities and Italian institutions for high-achieving international students.',
  },
]

export function Scholarships() {
  return (
    <section id="scholarships" className="scroll-mt-20 bg-primary text-primary-foreground">
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-5">
            <p className="font-heading text-xs font-semibold tracking-[0.3em] text-gold-light uppercase">
              Scholarship guidance
            </p>
            <h2 className="font-heading text-3xl leading-tight font-semibold text-balance md:text-4xl">
              Studying in Italy can cost far less than you think.
            </h2>
            <p className="leading-relaxed text-pretty text-primary-foreground/75">
              Italy offers some of the most accessible scholarship systems in Europe. The catch is the paperwork:
              strict deadlines, income documents and translations. That is exactly where we help.
            </p>
          </div>
          <ul className="flex flex-col lg:col-span-7">
            {scholarships.map((item) => (
              <li
                key={item.name}
                className="flex flex-col gap-2 border-b border-primary-foreground/15 py-6 first:pt-0 last:border-b-0 md:flex-row md:gap-8"
              >
                <h3 className="font-heading font-semibold text-gold-light md:w-56 md:shrink-0">{item.name}</h3>
                <p className="leading-relaxed text-primary-foreground/80">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
