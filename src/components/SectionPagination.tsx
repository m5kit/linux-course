import { cn } from '@/lib/utils'

interface SectionPaginationProps {
  sectionIds: string[]
  labels: string[]
  activeId: string
  onSelect: (id: string) => void
}

export function SectionPagination({
  sectionIds,
  labels,
  activeId,
  onSelect,
}: SectionPaginationProps) {
  return (
    <nav
      aria-label="Навигация по секциям"
      className="fixed top-1/2 right-5 z-50 hidden -translate-y-1/2 flex-col items-center gap-3 sm:flex"
    >
      {sectionIds.map((id, index) => (
        <button
          key={id}
          type="button"
          aria-label={labels[index]}
          aria-current={activeId === id}
          onClick={() => onSelect(id)}
          className="group relative flex items-center justify-center p-1"
        >
          <span
            className={cn(
              'block size-2.5 rounded-full transition-all duration-300',
              activeId === id
                ? 'scale-125 bg-primary ring-4 ring-primary/25'
                : 'bg-muted-foreground/40 group-hover:bg-muted-foreground',
            )}
          />
          <span
            role="tooltip"
            className="pointer-events-none absolute top-1/2 right-full mr-3 -translate-y-1/2 rounded-md border border-border bg-popover px-2.5 py-1 text-xs whitespace-nowrap text-popover-foreground opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            {labels[index]}
          </span>
        </button>
      ))}
    </nav>
  )
}
