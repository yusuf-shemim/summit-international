import { ItalyFlag } from '@/components/italy-flag'

const cities = ['Roma', 'Milano', 'Bologna', 'Torino', 'Padova', 'Firenze', 'Pisa', 'Napoli', 'Pavia', 'Trento']

function CityRow({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center gap-10 pr-10" aria-hidden={hidden || undefined}>
      {cities.map((city) => (
        <li key={city} className="flex items-center gap-10">
          <span className="font-heading text-lg font-semibold tracking-[0.2em] whitespace-nowrap uppercase">
            {city}
          </span>
          <ItalyFlag className="h-3 w-4.5" />
        </li>
      ))}
    </ul>
  )
}

export function ItalyCities() {
  return (
    <section aria-label="Italian university cities we place students in" className="overflow-hidden border-y border-border py-5">
      <div className="marquee flex w-max">
        <CityRow />
        <CityRow hidden />
      </div>
    </section>
  )
}
