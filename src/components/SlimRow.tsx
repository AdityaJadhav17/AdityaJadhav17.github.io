import type { ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'

type SlimRowProps = {
  id: string
  title: string
  as?: 'h3' | 'h4'
  // Under the title, before the row is opened.
  meta?: ReactNode
  result: ReactNode
  children: ReactNode
}

// One line for a secondary item (a smaller project, a club role): its name and
// result stay visible and the rest opens in place. A native <details>, so it
// works without JS and lazy images inside load only once it is open.
export function SlimRow({ id, title, as: Title = 'h3', meta, result, children }: SlimRowProps) {
  return (
    <article id={id} className="border-b border-border">
      <details className="group">
        <summary className="grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-1 py-5 select-none md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)_auto] [&::-webkit-details-marker]:hidden">
          <div>
            <Title className="font-heading text-lg font-semibold text-foreground underline-offset-4 group-open:no-underline [summary:hover_&]:underline">
              {title}
            </Title>
            {meta}
          </div>
          <p className="text-sm text-muted-foreground md:text-base">{result}</p>
          <ChevronDown
            aria-hidden="true"
            className="col-start-2 row-span-2 row-start-1 size-5 text-muted-foreground transition-transform duration-200 group-open:rotate-180 md:col-start-3 md:row-span-1"
          />
        </summary>
        {children}
      </details>
    </article>
  )
}
