import Image from 'next/image'
import { Award } from 'lucide-react'
import { cms } from '@/lib/cms'
import { ItalyFlag } from '@/components/italy-flag'

export async function SuccessStories() {
  const entries = await cms.getEntries('success-stories')
  const stories = entries
    .filter((entry) => entry.data.status === 'published')
    .sort((a, b) => a.data.order - b.data.order)

  if (stories.length === 0) return null

  return (
    <section id="stories" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto max-w-6xl py-20 md:px-5 md:py-28">
        <div className="flex flex-col gap-4 px-5 md:max-w-2xl md:px-0">
          <p className="font-heading text-xs font-semibold tracking-[0.3em] text-gold uppercase">
            Success stories
          </p>
          <h2 className="font-heading text-3xl leading-tight font-semibold text-balance md:text-4xl">
            Students who reached their summit.
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            Real journeys from consultation to campus, with the universities and scholarships they earned.
          </p>
        </div>

        <ul className="mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-4 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0">
          {stories.map(({ slug, data }) => (
            <li
              key={slug}
              className="flex w-[85%] shrink-0 snap-start flex-col overflow-hidden rounded-xl border border-border bg-card md:w-auto"
            >
              {data.photo && (
                <div className="relative aspect-[4/3]">
                  <Image
                    src={data.photo}
                    alt={`Portrait of ${data.name}`}
                    fill
                    sizes="(min-width: 768px) 33vw, 85vw"
                    className="object-cover"
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col gap-5 p-6">
                {data.scholarship && (
                  <p className="flex items-center gap-2 text-xs font-semibold text-gold">
                    <Award className="size-4" aria-hidden="true" />
                    {data.scholarship}
                  </p>
                )}
                <blockquote className="flex-1 leading-relaxed text-pretty">
                  <p>{`\u201C${data.quote}\u201D`}</p>
                </blockquote>
                <div className="flex flex-col gap-1 border-t border-border pt-4">
                  <p className="font-heading font-semibold">{data.name}</p>
                  <p className="text-sm text-muted-foreground">{`${data.programme}, ${data.university}`}</p>
                  <p className="flex items-center gap-2 text-xs text-muted-foreground">
                    <ItalyFlag className="h-2.5 w-4" />
                    {`${data.city} · Intake ${data.intake}`}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
