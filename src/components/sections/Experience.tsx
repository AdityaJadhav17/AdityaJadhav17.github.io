import { useEffect, useRef } from 'react'
import { experience } from '@/content/experience'
import { Reveal } from '@/components/motion/Reveal'
import { SlimRow } from '@/components/SlimRow'
import { railProgress } from '@/lib/motion'
import { TimelineEntry } from '@/components/sections/TimelineEntry'

// Vertical timeline, newest first (order comes from src/content/experience.ts,
// which also carries a code comment noting the UC San Diego entry's
// highlights are scope-derived pending real accomplishments; not repeated
// or altered here). Dates render in tabular Archivo; mono is for stack tags only.
//
// The connector was previously a per-entry segment inside each row. It is now
// one continuous track down the whole list, with an accent line drawn over it
// whose height follows scroll position, because a scrubbed draw needs a single
// element to scale rather than five independent ones.
// Paid roles on the timeline; the club roles are slim rows under "Leadership",
// the same treatment as the smaller projects in Work.
const jobs = experience.filter((e) => e.group === 'work')
const clubs = experience.filter((e) => e.group === 'leadership')

export function Experience() {
  const listRef = useRef<HTMLDivElement>(null)

  // The scroll position drives one CSS variable, --p, on the list wrapper.
  // The rail and the dots read it in theme.css (.rail-line, .rail-dot), which
  // also draws everything fully under reduced motion. Scroll events arrive at
  // most once a frame, and each does one read then one write.
  useEffect(() => {
    const node = listRef.current
    if (!node) return
    const update = () => {
      const { top, height } = node.getBoundingClientRect()
      node.style.setProperty('--p', railProgress(top, height, window.innerHeight).toFixed(3))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <Reveal as="section" id="experience" className="py-16 md:py-20">
      <div className="container-site">
        <Reveal.Item>
          <h2 className="section-title">Experience</h2>
        </Reveal.Item>

        {/* Wrapper supplies the positioning context for the track and drawn
            line and the ref the scroll handler measures: HTML's content model only
            allows <li> (and script-supporting elements) as direct children
            of an <ol>, so the two decorative spans live here. */}
        <div ref={listRef} className="relative mt-8 md:mt-12">
          {/* Static track and drawn line, centred under the dot column: left
              7px for the 16px column below lg, and 10px past the 8rem date
              column for the 12px one from lg (a 1px rule cannot be centred in
              an even column, so both sit half a pixel left). Verify by
              measurement, not by trusting this sum. */}
          <span
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[7px] w-px bg-border lg:left-[calc(8rem+10px)]"
          />
          <span
            aria-hidden="true"
            className="rail-line absolute top-2 bottom-2 left-[7px] w-px origin-top bg-accent-signal lg:left-[calc(8rem+10px)]"
          />

          <ol className="space-y-10">
            {jobs.map((entry, index) => (
              <TimelineEntry key={entry.id} entry={entry} index={index} total={jobs.length} />
            ))}
          </ol>
        </div>

        <Reveal.Item>
          <h3 className="label mt-12">Leadership</h3>
          <div className="mt-4 border-t border-border">
            {clubs.map(({ id, role, organization, start, end, highlights }) => (
              <SlimRow
                key={id}
                id={`experience-${id}`}
                title={role}
                as="h4"
                meta={
                  <p className="text-sm text-muted-foreground">
                    {organization}, <span className="whitespace-nowrap tabular-nums">{start} – {end}</span>
                  </p>
                }
                result={highlights[0]}
              >
                <ul className="max-w-[70ch] list-disc space-y-1.5 pt-1 pb-8 pl-5 text-base text-foreground">
                  {highlights.slice(1).map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </SlimRow>
            ))}
          </div>
        </Reveal.Item>
      </div>
    </Reveal>
  )
}
