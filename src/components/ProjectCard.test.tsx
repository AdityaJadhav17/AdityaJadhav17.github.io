import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import { projects } from '@/content/projects'
import { ProjectCard, ProjectRow } from './ProjectCard'

const byId = (id: string) => projects.find((p) => p.id === id)!

describe('ProjectCard', () => {
  it('shows title, context and outcome, with the metric semibold, not in accent', () => {
    const p = byId('sim2real')
    render(<ProjectCard project={p} />)
    expect(screen.getByRole('heading', { name: p.title })).toBeInTheDocument()
    expect(screen.getByText(p.context!)).toBeInTheDocument()
    const metric = screen.getByText(p.metric!)
    expect(metric).toHaveClass('font-semibold', 'tabular-nums')
    expect(metric).not.toHaveClass('font-mono')
    expect(metric).not.toHaveClass('text-accent-ink')
    expect(metric.parentElement).toHaveTextContent(p.outcome)
  })

  it('shows the plain-English summary under the title', () => {
    const p = byId('watchtower')
    render(<ProjectCard project={p} />)
    expect(screen.getByText(p.summary)).toBeInTheDocument()
  })

  it('gives the code link a unique accessible name', () => {
    const p = byId('watchtower')
    render(<ProjectCard project={p} />)
    // \s* because dom-accessibility-api trims the sr-only span's leading space
    expect(screen.getByRole('link', { name: new RegExp(`^Code *for ${p.title}$`) })).toBeInTheDocument()
  })

  it('marks exactly the award projects as hackathon wins', () => {
    projects.forEach((p) => {
      const { unmount } = render(p.featured ? <ProjectCard project={p} /> : <ProjectRow project={p} />)
      expect(screen.queryAllByText('Hackathon winner'), p.id).toHaveLength(p.award ? 1 : 0)
      unmount()
    })
    expect(projects.filter((p) => p.award)).toHaveLength(3) // the hero says 3x
  })

  it('renders an outcome without a metric as plain text', () => {
    const p = byId('personal-tracker')
    render(<ProjectCard project={p} />)
    expect(screen.getByText(p.outcome)).toBeInTheDocument()
  })

  it('renders one image per project, dimmed in dark theme when its screenshot is light', () => {
    const p = byId('stockroom')
    render(<ProjectCard project={p} />)
    expect(screen.getAllByRole('img')).toHaveLength(1)
    const img = screen.getByAltText(p.image!.alt)
    expect(img).toHaveAttribute('loading', 'lazy')
    expect(img).toHaveClass('dark:brightness-[.85]')
    expect(img.className).not.toContain('dark:hidden')
  })

  it('shows at most five stack tags outside the details, plus a +N item', () => {
    const p = byId('travel-agntcy')
    const { container } = render(<ProjectCard project={p} />)
    const details = container.querySelector('details')!
    const visible = [...container.querySelectorAll('li')].filter((li) => !details.contains(li))
    expect(visible).toHaveLength(6)
    expect(visible.slice(0, 5).map((li) => li.textContent)).toEqual(p.stack.slice(0, 5))
    expect(screen.getByText('and 3 more')).toBeInTheDocument()
    expect(screen.getByText('+3')).toBeVisible()
  })

  it('links to the case study only when it has a page', () => {
    const p = byId('coverage-keeper')
    const { unmount } = render(<ProjectCard project={p} pageHref="/projects/coverage-keeper/" />)
    expect(screen.getByRole('link', { name: /case study/i })).toHaveAttribute('href', '/projects/coverage-keeper/')
    expect(screen.getByRole('link', { name: p.title })).toHaveAttribute('href', '/projects/coverage-keeper/')
    unmount()
    render(<ProjectCard project={p} />)
    expect(screen.queryByRole('link', { name: /case study/i })).toBeNull()
  })

  it('keeps a row closed, with its name and result showing and everything else inside', () => {
    const p = byId('bayt-qareeb')
    const { container } = render(<ProjectRow project={p} pageHref="/projects/bayt-qareeb/" />)
    const details = container.querySelector('details')!
    expect(details).not.toHaveAttribute('open')
    const summary = details.querySelector('summary')!
    expect(summary).toHaveTextContent(p.title)
    expect(summary).toHaveTextContent(p.outcome)
    expect(summary.querySelector('a')).toBeNull() // a link inside a summary is not reachable
    expect(details.querySelector('a[href="/projects/bayt-qareeb/"]')).not.toBeNull()
    for (const text of [p.problem, p.contribution, p.result!]) expect(details).toHaveTextContent(text)
    expect(details.querySelector('img')).toHaveAttribute('loading', 'lazy')
  })

  it('shows no +N item when the stack fits', () => {
    render(<ProjectCard project={byId('sim2real')} />)
    expect(screen.queryByText(/^\+\d/)).toBeNull()
  })

  it('keeps Problem, What I built, Stack and Result inside a details labelled "Read the details"', () => {
    const p = byId('travel-agntcy')
    const { container } = render(<ProjectCard project={p} />)
    const details = container.querySelector('details')!
    expect(details.querySelector('summary')).toHaveTextContent('Read the details')
    expect(details).not.toHaveAttribute('open')
    const d = within(details)
    for (const label of ['Problem', 'What I built', 'Stack', 'Result']) {
      expect(d.getByText(label)).toBeInTheDocument()
    }
    expect(d.getByText(p.problem)).toBeInTheDocument()
    expect(d.getByText(p.contribution)).toBeInTheDocument()
    expect(d.getByText(p.result!)).toBeInTheDocument()
    for (const tech of p.stack) expect(d.getByText(tech)).toBeInTheDocument()
  })
})
