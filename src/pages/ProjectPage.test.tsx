import { expect, test } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import { ProjectPage } from './ProjectPage'
import { fixtureStudy } from './fixture'
import { pageFor } from '@/lib/pages'
import { site } from '@/content/site'
import { projects } from '@/content/projects'

const props = pageFor(fixtureStudy)

test('renders the title, one h2 per section, a captioned table and a list', () => {
  const { container } = render(<ProjectPage {...props} />)
  expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
  expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('WatchTower')
  expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(fixtureStudy.sections.length)
  const table = screen.getByRole('table')
  expect(table.querySelector('caption')).not.toBeNull()
  for (const th of table.querySelectorAll('th')) expect(th.getAttribute('scope')).toBe('col')
  expect(within(container.querySelector('main section ul') as HTMLElement).getAllByRole('listitem').length).toBeGreaterThan(0)
})

test('the breadcrumb is an ordered list of three, ending on the current page', () => {
  render(<ProjectPage {...props} />)
  const crumbs = within(screen.getByRole('navigation', { name: 'Breadcrumb' }))
  const items = crumbs.getAllByRole('listitem')
  expect(items).toHaveLength(3)
  expect(items[2]).toHaveAttribute('aria-current', 'page')
  expect(crumbs.getByRole('link', { name: 'Projects' })).toHaveAttribute('href', '/#work')
})

test('the facts strip is a dl of Result, My role, Team, Links', () => {
  const { container } = render(<ProjectPage {...props} />)
  const dts = [...container.querySelectorAll('dl dt')].map((dt) => dt.textContent)
  expect(dts).toEqual(['Result', 'My role', 'Team', 'Links'])
})

test('the award badge shows only when the project has an award', () => {
  const { unmount } = render(<ProjectPage {...props} />)
  expect(screen.queryByText(/winner/i)).toBeNull()
  unmount()
  render(<ProjectPage {...props} project={{ ...props.project, award: 'Winner, fixture track' }} />)
  expect(screen.getByText('Winner, fixture track')).toBeInTheDocument()
})

test('ends with résumé, contact and next-project links', () => {
  render(<ProjectPage {...props} />)
  expect(screen.getByRole('link', { name: /view résumé/i })).toHaveAttribute('href', site.resumePage)
  expect(screen.getByRole('link', { name: /contact me/i })).toHaveAttribute('href', '/#contact')
  // The next project is also in the More projects list; the first match is the big link.
  expect(screen.getAllByRole('link', { name: new RegExp(props.next.title) })[0]).toHaveAttribute(
    'href',
    `/projects/${props.next.slug}/`,
  )
})

test('the screenshot loads first, with its size reserved', () => {
  for (const project of [props.project]) {
    const { unmount } = render(<ProjectPage {...props} project={project} />)
    const img = screen.getByAltText(project.image!.alt)
    expect(img).not.toHaveAttribute('loading', 'lazy')
    expect(img).toHaveAttribute('fetchpriority', 'high')
    expect(img).toHaveAttribute('width', String(project.image!.width))
    expect(img).toHaveAttribute('height', String(project.image!.height))
    unmount()
  }
})

test('a project with a chart and no screenshot shows the tier chart in its place', () => {
  const ttr = projects.find((p) => p.slug === 'talk-to-robot')!
  expect(ttr.image).toBeUndefined()
  render(<ProjectPage {...props} project={ttr} />)
  expect(screen.getByRole('img', { name: ttr.chart!.alt })).toBeInTheDocument()
})

test('navbar section links point back to the homepage', () => {
  render(<ProjectPage {...props} />)
  const nav = within(screen.getByRole('navigation', { name: 'Primary' }))
  const hrefs = nav.getAllByRole('link').map((a) => a.getAttribute('href'))
  expect(hrefs.length).toBeGreaterThan(0)
  for (const href of hrefs) expect(href).toMatch(/^\/#/)
})

test('only a project with a phone crop is boxed to 4:3 on phones; others keep their own shape', () => {
  const withCrop = projects.find((p) => p.image?.mobileSrcSet)!
  const noCrop = projects.find((p) => p.slug === 'stockroom')!
  expect(noCrop.image!.mobileSrcSet).toBeUndefined()
  const { unmount } = render(<ProjectPage {...props} project={withCrop} />)
  expect(screen.getByAltText(withCrop.image!.alt)).toHaveClass('aspect-[4/3]', 'object-cover')
  unmount()
  render(<ProjectPage {...props} project={noCrop} />)
  const img = screen.getByAltText(noCrop.image!.alt)
  expect(img.className).not.toMatch(/aspect-|object-cover/)
})

test('shows when the page was published, as a machine-readable date', () => {
  const { container } = render(<ProjectPage {...props} />)
  const time = container.querySelector('time')!
  expect(time).toHaveAttribute('datetime', fixtureStudy.published)
  expect(time.textContent).toBe('1 June 2026')
})

test('links to every other published project', () => {
  render(<ProjectPage {...props} />)
  const nav = screen.getByRole('navigation', { name: 'More projects' })
  const hrefs = within(nav).getAllByRole('link').map((a) => a.getAttribute('href'))
  expect(hrefs).toEqual(props.others.map((p) => `/projects/${p.slug}/`))
  expect(hrefs).not.toContain(`/projects/${props.project.slug}/`)
  expect(hrefs.length).toBeGreaterThanOrEqual(7)
})

test('sources render as an ordered list of external links, and only when set', () => {
  const { unmount } = render(<ProjectPage {...props} />)
  expect(screen.queryByText('Sources')).toBeNull()
  unmount()
  const sources = [
    { label: 'First source', url: 'https://example.com/one' },
    { label: 'Second source', url: 'https://example.com/two' },
  ]
  render(<ProjectPage {...props} study={{ ...fixtureStudy, sources }} />)
  const list = screen.getByRole('list', { name: 'Sources' })
  expect(list.tagName).toBe('OL')
  const links = within(list).getAllByRole('link')
  expect(links.map((a) => a.getAttribute('href'))).toEqual(sources.map((s) => s.url))
  for (const a of links) expect(a).toHaveAttribute('rel', 'noopener noreferrer')
  expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(fixtureStudy.sections.length)
})
