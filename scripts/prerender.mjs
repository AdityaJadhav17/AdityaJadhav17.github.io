// Runs after both Vite builds. Puts the rendered app and the generated head
// into dist/index.html so crawlers, unfurlers and no-JS visitors get the
// whole page, then removes the temporary SSR bundle.
import { readFileSync, readdirSync, writeFileSync, rmSync, mkdirSync } from 'node:fs'
import { execSync } from 'node:child_process'
import { pathToFileURL } from 'node:url'
import { dirname, resolve } from 'node:path'
import { addBeacon, addCsp } from './csp.mjs'
import { fill, readTokens } from './tokens.mjs'

const ssr = await import(pathToFileURL(resolve('dist-ssr/entry-server.js')).href)
const file = resolve('dist/index.html')
const html = readFileSync(file, 'utf8')
for (const marker of ['<!--app-head-->', '<!--app-html-->']) {
  const n = html.split(marker).length - 1
  if (n !== 1) throw new Error(`prerender: expected exactly 1 ${marker} in dist/index.html, found ${n}`)
}
// Preload only the above-the-fold display face (Archivo latin). The hash in the
// file name changes with the fontsource version, so look it up rather than pin it.
const archivo = readdirSync('dist/assets').find((f) => /^archivo-latin-wght-normal-.+\.woff2$/.test(f))
if (!archivo) throw new Error('prerender: Archivo latin woff2 not found in dist/assets')
const preload = `<link rel="preload" as="font" type="font/woff2" href="/assets/${archivo}" crossorigin>
    `
// Function replacers: a string replacement would interpret $&, $' and $` in the content.
// app-html goes first so a literal placeholder inside the rendered content can never be
// matched by the app-head replace. The CSP goes in last, so the hash covers the final file.
// Analytics stay off until site.analytics.cloudflareToken is set: no beacon, CSP unchanged.
const token = ssr.site.analytics.cloudflareToken
const tokens = readTokens()
function writePage(outFile, app, head) {
  if (!app) throw new Error(`prerender: render() returned an empty string for ${outFile}`)
  const page = fill(html, tokens)
    .replace('<!--app-html-->', () => app)
    .replace('<!--app-head-->', () => head)
  mkdirSync(dirname(outFile), { recursive: true })
  writeFileSync(outFile, addCsp(token ? addBeacon(page, token) : page, { analytics: Boolean(token) }))
}
const published = ssr.pages.map(({ project, study }) => ({ project, study }))
writePage(file, ssr.render(), preload + ssr.buildHead({ published }))
for (const p of ssr.pages) {
  // No portrait preload on a project page: only the font preload applies.
  writePage(resolve(`dist${p.path}index.html`), ssr.render(p.path), preload + ssr.buildHead({ current: { project: p.project, study: p.study }, published }))
}
// The résumé page: noindex (it repeats the homepage and the PDF), so it stays out of the sitemap.
writePage(resolve(`dist${ssr.site.resumePage}index.html`), ssr.render(ssr.site.resumePage), preload + ssr.resumeHead())
// The 404 page is static and JS-free, so it gets the same hashed font by file name.
const notFound = resolve('dist/404.html')
writeFileSync(notFound, readFileSync(notFound, 'utf8').replace('{{archivo}}', archivo))

// The origin comes from package.json, same as the canonical URL in head.ts.
const { homepage } = JSON.parse(readFileSync('package.json', 'utf8'))
if (typeof homepage !== 'string') throw new Error('prerender: package.json homepage is missing')
const siteUrl = new URL(homepage)
if (siteUrl.protocol !== 'https:') throw new Error(`prerender: homepage must be https, got ${homepage}`)
const xmlEscape = (v) => v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;')
// lastmod is the last commit date (the content's real age); the build date if git is unavailable.
let lastmod = new Date().toISOString().slice(0, 10)
try {
  lastmod = execSync('git log -1 --format=%cs', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim() || lastmod
} catch {
  // no git here: keep the build date
}
writeFileSync(
  resolve('dist/sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[{ path: '/', lastmod }, ...ssr.pages.map((p) => ({ path: p.path, lastmod: p.study.updated ?? p.study.published }))]
  .map((u) => `  <url>
    <loc>${xmlEscape(siteUrl.origin + u.path)}</loc>
    <lastmod>${u.lastmod}</lastmod>
  </url>`)
  .join('\n')}
</urlset>
`,
)
// Expires is a year from the build, so a deploy at least yearly keeps it valid.
const { site, projects, pages, currentRoles } = ssr
mkdirSync(resolve('dist/.well-known'), { recursive: true })
writeFileSync(
  resolve('dist/.well-known/security.txt'),
  `Contact: mailto:${site.email}
Expires: ${new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString()}
Preferred-Languages: en
Canonical: ${siteUrl.origin}/.well-known/security.txt
`,
)
// Job titles only: the employer's name stays out of this file (see the guard below).
const roles = currentRoles.map((r) => r.split(' @ ')[0]).join(', ')
const llms = `# ${site.name}

> ${site.description}

${site.discipline}. ${site.availability}${roles && ` Current role: ${roles}.`}

## Links
- [Resume](${siteUrl.origin}${site.resumePath})
${site.social.map((s) => `- [${s.label}](${s.url})`).join('\n')}
- [Email](mailto:${site.email})

## Projects
${projects
  .map((p) => {
    const page = pages.find((x) => x.project === p)
    const url = page ? siteUrl.origin + page.path : (p.links.live ?? p.links.demo ?? p.links.github ?? `${siteUrl.origin}/#project-${p.id}`)
    return `- [${p.title}](${url}): ${p.summary}`
  })
  .join('\n')}

## Awards
${projects.filter((p) => p.award).map((p) => `- ${p.title}: ${p.award}`).join('\n')}

## Education
- ${site.education.degree}, ${site.education.institution} (${site.education.status})
`
if (/\u2014|Lumulus/.test(llms)) throw new Error('prerender: llms.txt contains an em dash or "Lumulus"')
writeFileSync(resolve('dist/llms.txt'), llms)
rmSync('dist-ssr', { recursive: true, force: true })
console.log(`prerender: dist/index.html, ${pages.length} project page(s), resume/, 404.html, sitemap.xml, .well-known/security.txt, llms.txt written`)
