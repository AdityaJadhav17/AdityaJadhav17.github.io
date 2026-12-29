import { projects } from '@/content/projects'
import { ProjectCard, ProjectRow } from '@/components/ProjectCard'
import { Reveal } from '@/components/motion/Reveal'
import { pagePath, publishedSlugs } from '@/lib/pages'

const pageHref = (slug: string) => (publishedSlugs.includes(slug) ? pagePath(slug) : undefined)

// The four `featured: true` projects render full width, one card per row in
// array order; the rest are slim rows that open in place, so the page stays
// short while every project name and result stays visible.
//
// Each project is its own Reveal.Item so they arrive as a sequence rather
// than as one slab. Stack tags inside a card are deliberately not staggered:
// at five per card that reads as a loading state, not as choreography.
export function Work() {
  const featured = projects.filter((project) => project.featured)
  const rest = projects.filter((project) => !project.featured)

  return (
    <Reveal as="section" id="work" className="border-t border-border py-20 md:py-32">
      <div className="container-site">
        <Reveal.Item>
          <h2 className="section-title">Selected Work</h2>
        </Reveal.Item>

        <div className="mt-8 flex flex-col gap-10 md:mt-12 md:gap-12">
          {featured.map((project) => (
            <Reveal.Item key={project.id}>
              <ProjectCard project={project} pageHref={pageHref(project.slug)} />
            </Reveal.Item>
          ))}
        </div>

        <div className="mt-12 border-t border-border md:mt-16">
          {rest.map((project) => (
            <Reveal.Item key={project.id}>
              <ProjectRow project={project} pageHref={pageHref(project.slug)} />
            </Reveal.Item>
          ))}
        </div>
      </div>
    </Reveal>
  )
}
