import { cn } from '@/lib/utils'

export function ItalyFlag({ className, wave = false }: { className?: string; wave?: boolean }) {
  return (
    <span
      role="img"
      aria-label="Flag of Italy"
      className={cn(
        'inline-flex h-4 w-6 shrink-0 overflow-hidden rounded-[2px] shadow-sm ring-1 ring-primary/10',
        wave && 'flag-wave',
        className,
      )}
    >
      <span className="flex-1 bg-italy-green" />
      <span className="flex-1 bg-italy-white" />
      <span className="flex-1 bg-italy-red" />
    </span>
  )
}

export function TricoloreStripe({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn('flex h-1 w-full', className)}>
      <span className="flex-1 bg-italy-green" />
      <span className="flex-1 bg-italy-white" />
      <span className="flex-1 bg-italy-red" />
    </div>
  )
}
