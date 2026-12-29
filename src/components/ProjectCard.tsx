import { Award, BookOpen, ChevronDown, ExternalLink, FileText } from 'lucide-react'
import { FaGithub, FaYoutube } from 'react-icons/fa'
import type { Project } from '@/content/projects'
import { TierChart } from '@/components/TierChart'
import { cn } from '@/lib/utils'

type ProjectCardProps = {
  project: Project
  // The project's own page, when it has one: the title and a "Case study" link go there.
  pageHref?: string
}

// A featured project: poster, title, context, one outcome line (the metric
// semibold), five stack tags, links; the Problem -> What I built -> Stack ->
// Result story sits in a <details> below. No card chrome from md up, where the
// poster takes 45% of the container beside the text; below md it is a carded
// stack. The other projects are a ProjectRow. `project.image` is optional
// (talk-to-robot draws a chart instead) and falls back to a typographic
// treatment built from design tokens.
const MAX_TAGS = 5
// `sizes` for the images, from measured renders. The container pads 20px
// (<768), 32px (768+), 48px (1024+) and stops at 1200px; from 768 both images
// take 45% of it. Below that the card's poster also loses 26px to its frame.
const SIZES_MD =
  '(min-width: 1200px) 497px, (min-width: 1024px) calc(45vw - 43px), (min-width: 768px) calc(45vw - 29px)'
const CARD_SIZES = `${SIZES_MD}, calc(100vw - 66px)`
const ROW_SIZES = `${SIZES_MD}, calc(100vw - 40px)`
const tagClass =
  'rounded-md border border-border bg-muted px-2 py-0.5 font-mono text-xs text-muted-foreground'
// Visible text stays 14px; the pseudo-element grows the hit area to 44px
// without overlapping its neighbour (gap-4 = 16px, each side adds 8px).
const linkClass =
  "relative inline-flex items-center gap-1.5 font-sans text-sm font-medium text-foreground underline underline-offset-4 transition-colors duration-200 after:absolute after:-inset-x-2 after:-inset-y-3 after:content-[''] hover:decoration-2"

function Outcome({ project }: { project: Project }) {
  const { outcome, metric } = project
  const at = metric ? outcome.indexOf(metric) : -1
  const before = at < 0 ? outcome : outcome.slice(0, at)
  const after = at < 0 ? '' : outcome.slice(at + metric!.length)
  return (
    <>
      {before}
      {metric && <span className="font-semibold tabular-nums">{metric}</span>}
      {after}
    </>
  )
}

function HackathonLabel() {
  return (
    // The full award text is in the outcome line and on the project page.
    <p className="inline-flex items-center gap-1.5 pt-1 text-sm font-medium text-card-foreground">
      <Award aria-hidden="true" className="size-4 shrink-0 stroke-accent-signal" />
      Hackathon winner
    </p>
  )
}

function ProjectLinks({ project, pageHref }: { project: Project; pageHref?: string }) {
  // Apply the brand-mark split consistently: every links.github
  // points at GitHub, so the code link always gets the real GitHub mark.
  // A demo link only gets the YouTube mark when it actually is one
  // (travel-agntcy's is youtu.be; sim2real's is a Kaggle URL and stays
  // generic); a live-site link is never a brand link, so it always stays
  // the generic Lucide ExternalLink. Restores the previous site's
  // FaGithub / FaYoutube / FiExternalLink split.
  const codeLink = project.links.github
  const liveLink = project.links.live
  const demoLink = project.links.demo
  const secondaryLink = liveLink ?? demoLink
  const paperLink = project.links.paper
  const secondaryLabel = liveLink ? 'Live' : 'Demo'
  const isYouTubeDemo = !liveLink && Boolean(demoLink) && demoLink!.includes('youtu')
  const SecondaryIcon = isYouTubeDemo ? FaYoutube : ExternalLink
  if (!(pageHref || codeLink || secondaryLink || paperLink)) return null

  return (
    <div className="mt-auto flex flex-wrap gap-4">
      {pageHref && (
        <a href={pageHref} className={linkClass}>
          <BookOpen aria-hidden="true" className="size-4" />
          Case study<span className="sr-only"> for {project.title}</span>
        </a>
      )}
      {codeLink && (
        <a href={codeLink} target="_blank" rel="noopener noreferrer" className={linkClass}>
          <FaGithub aria-hidden="true" className="size-4" />
          Code<span className="sr-only"> for {project.title}</span>
        </a>
      )}
      {secondaryLink && (
        <a
          href={secondaryLink}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(linkClass, 'group/link')}
        >
          {/* Leans up and to the right, the direction the link goes.
              Only for the generic external-link glyph: when the demo is
              a YouTube link this renders the brand mark instead, which
              stays still. */}
          <SecondaryIcon
            aria-hidden="true"
            className={cn(
              'size-4',
              !isYouTubeDemo &&
                'icon-nudge transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5',
            )}
          />
          {secondaryLabel}<span className="sr-only"> for {project.title}</span>
        </a>
      )}

      {paperLink && (
        <a
          href={paperLink}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(linkClass, 'group/link')}
        >
          <FileText
            aria-hidden="true"
            className="icon-nudge size-4 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
          />
          Paper<span className="sr-only"> for {project.title}</span>
        </a>
      )}
    </div>
  )
}

function ProjectStory({ project }: { project: Project }) {
  return (
    <div className="space-y-4 pt-2 pb-2">
      <div>
        <p className="label">Problem</p>
        <p className="mt-1 text-sm text-card-foreground">{project.problem}</p>
      </div>
      <div>
        <p className="label">What I built</p>
        <p className="mt-1 text-sm text-card-foreground">{project.contribution}</p>
      </div>
      <div>
        <p className="label">Stack</p>
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <li key={tech} className={tagClass}>
              {tech}
            </li>
          ))}
        </ul>
      </div>
      {project.result && (
        <div>
          <p className="label">Result</p>
          <p className="mt-1 max-w-[68ch] text-base text-foreground">{project.result}</p>
        </div>
      )}
    </div>
  )
}

export function ProjectCard({ project, pageHref }: ProjectCardProps) {
  // Posters are 4:3 on phones (a taller crop keeps the text legible), 16:10 from md.
  const ratio = 'aspect-[4/3] md:aspect-[16/10]'
  const shownStack = project.stack.slice(0, MAX_TAGS)
  const hiddenCount = project.stack.length - shownStack.length

  return (
    <article
      id={`project-${project.id}`}
      // Carded below md, then bare (no border, ground or shadow) and side by side.
      className="flex flex-col overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-md md:flex-row md:items-center md:gap-10 md:overflow-visible md:rounded-none md:border-0 md:bg-transparent md:shadow-none"
    >
      <div className="shrink-0 border-b border-border bg-muted p-3 md:w-[45%] md:border-0 md:bg-transparent md:p-0">
        {project.chart ? (
          <TierChart
            alt={project.chart.alt}
            className={cn('w-full rounded-md bg-card ring-1 ring-border md:rounded-lg', ratio)}
          />
        ) : project.image ? (
          <picture className="block">
            {project.image.mobileSrcSet && (
              <source media="(width < 48rem)" srcSet={project.image.mobileSrcSet} sizes={CARD_SIZES} />
            )}
            <img
              src={project.image.src}
              srcSet={project.image.srcSet}
              sizes={CARD_SIZES}
              alt={project.image.alt}
              width={project.image.width}
              height={project.image.height}
              loading="lazy"
              decoding="async"
              className={cn(
                // Every image is pre-cropped to its slot (16:10, 4:3 on phones), so
                // object-cover only absorbs rounding. Each project shows the same
                // screen in both themes; light screenshots are dimmed in dark
                // theme so they do not glare. Never inverted.
                'w-full rounded-md object-cover ring-1 ring-border md:rounded-lg',
                project.image.tone === 'light' && 'dark:brightness-[.85]',
                ratio,
              )}
            />
          </picture>
        ) : (
          <div
            aria-hidden="true"
            className={cn('flex w-full flex-col justify-center gap-2 rounded-md bg-muted p-6 md:rounded-lg', ratio)}
          >
            <p className="font-heading text-2xl leading-tight font-semibold tracking-tight text-foreground uppercase md:text-3xl">
              {project.title}
            </p>
            <div className="h-px w-12 bg-border" />
            <p className="font-mono text-xs tracking-wide text-muted-foreground uppercase">
              {project.stack.slice(0, 4).join(' / ')}
            </p>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6 md:p-0">
        <div className="space-y-1">
          <h3 className="font-heading text-xl font-semibold text-card-foreground md:text-2xl">
            {pageHref ? (
              // ::after grows the box (about 24px) to a 44px+ touch target. inline-block
              // keeps that box whole when a long title wraps to two lines.
              <a href={pageHref} className="relative inline-block underline-offset-4 after:absolute after:inset-x-0 after:-inset-y-3 after:content-[''] hover:underline">
                {project.title}
              </a>
            ) : (
              project.title
            )}
          </h3>
          <p className="text-sm text-muted-foreground">{project.summary}</p>
          {project.context && <p className="label">{project.context}</p>}
          {project.award && <HackathonLabel />}
        </div>

        <p className="text-base text-card-foreground">
          <Outcome project={project} />
        </p>

        <ul className="flex flex-wrap gap-1.5">
          {shownStack.map((tech) => (
            <li key={tech} className={tagClass}>
              {tech}
            </li>
          ))}
          {hiddenCount > 0 && (
            <li className={tagClass}>
              <span aria-hidden="true">+{hiddenCount}</span>
              <span className="sr-only">and {hiddenCount} more</span>
            </li>
          )}
        </ul>

        <ProjectLinks project={project} pageHref={pageHref} />

        {/* Native disclosure: no JS, keyboard and screen-reader support for
            free, and the closed content stays in the prerendered HTML. The
            chevron turns by rotation, not translation, so it may keep
            animating under reduced motion. */}
        <details className="group -mb-2 border-t border-border">
          <summary className="flex min-h-11 w-fit cursor-pointer list-none items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors duration-200 select-none hover:text-foreground [&::-webkit-details-marker]:hidden">
            Read the details
            <span className="sr-only"> about {project.title}</span>
            <ChevronDown
              aria-hidden="true"
              className="size-4 transition-transform duration-200 group-open:rotate-180"
            />
          </summary>
          <ProjectStory project={project} />
        </details>
      </div>
    </article>
  )
}

// Every other project: one line with its name and result, which opens to the
// links, the story and the screenshot. A native <details> like the card's, so it
// works without JS, and its lazy image loads only once the row is open.
export function ProjectRow({ project, pageHref }: ProjectCardProps) {
  return (
    <article id={`project-${project.id}`} className="border-b border-border">
      <details className="group">
        <summary className="grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-1 py-5 select-none md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)_auto] [&::-webkit-details-marker]:hidden">
          <div>
            <h3 className="font-heading text-lg font-semibold text-foreground underline-offset-4 group-open:no-underline [summary:hover_&]:underline">
              {project.title}
            </h3>
            {project.award && <HackathonLabel />}
          </div>
          <p className="text-sm text-muted-foreground md:text-base">
            <Outcome project={project} />
          </p>
          <ChevronDown
            aria-hidden="true"
            className="col-start-2 row-span-2 row-start-1 size-5 text-muted-foreground transition-transform duration-200 group-open:rotate-180 md:col-start-3 md:row-span-1"
          />
        </summary>

        <div className="grid gap-6 pt-2 pb-10 md:grid-cols-[minmax(0,1fr)_45%] md:gap-10">
          <div className="space-y-4">
            <div className="space-y-1">
              <p className="text-base text-foreground">{project.summary}</p>
              {project.context && <p className="label">{project.context}</p>}
            </div>
            <ProjectLinks project={project} pageHref={pageHref} />
            <ProjectStory project={project} />
          </div>
          {project.image && (
            <img
              src={project.image.src}
              srcSet={project.image.srcSet}
              sizes={ROW_SIZES}
              alt={project.image.alt}
              width={project.image.width}
              height={project.image.height}
              loading="lazy"
              decoding="async"
              className={cn(
                'aspect-[2/1] w-full self-start rounded-md object-cover ring-1 ring-border md:rounded-lg',
                project.image.tone === 'light' && 'dark:brightness-[.85]',
              )}
            />
          )}
        </div>
      </details>
    </article>
  )
}
