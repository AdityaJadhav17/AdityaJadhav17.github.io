import { Download, ExternalLink } from 'lucide-react'
import { site } from '@/content/site'
import { SkipLink } from '@/components/layout/SkipLink'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Button } from '@/components/ui/button'

// The résumé PDF in the browser's own viewer, so a recruiter reads it without
// downloading. Phones can't show an embedded PDF (Android Chrome shows none),
// so below md they get an SVG render of the same page instead, which taps
// through to the PDF. The PDF is served same-origin; public/_headers lets this
// page frame it. The SVG must be regenerated whenever the PDF changes: the
// unit test pins the PDF's hash and says how.
export function ResumePage() {
  return (
    <>
      <SkipLink />
      <Navbar sectionIds={[]} base="/" />
      <main id="main" className="container-site pt-8 pb-20 md:pt-14 md:pb-32">
        <nav aria-label="Breadcrumb" className="hero-in">
          <ol className="flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
            <li>
              <a href="/" className="relative underline-offset-4 after:absolute after:-inset-3 after:content-[''] hover:text-foreground hover:underline">
                {site.name}
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-foreground">
              Résumé
            </li>
          </ol>
        </nav>
        <div className="mt-8 flex flex-col gap-6 md:mt-10 md:flex-row md:items-end md:justify-between">
          <h1 className="font-heading text-[clamp(2.5rem,7vw,5rem)] leading-[0.95] font-bold tracking-tight text-foreground uppercase">
            Résumé
          </h1>
          <div className="grid grid-cols-1 gap-3 sm:flex sm:flex-wrap">
            <Button asChild size="lg" className="h-11 px-4">
              <a href={site.resumePath} download>
                <Download aria-hidden="true" className="icon-nudge transition-transform duration-200 group-hover/button:translate-y-0.5" />
                Download PDF
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-11 px-4">
              <a href={site.resumePath} target="_blank" rel="noopener">
                <ExternalLink aria-hidden="true" className="size-4" />
                Open in new tab
              </a>
            </Button>
          </div>
        </div>
        {/* loading="lazy" on both keeps each from being fetched where it is display:none. */}
        <a href={site.resumePath} className="mt-8 block md:hidden">
          <img
            src={site.resumeImagePath}
            alt={`${site.name}'s résumé. Tap to open the PDF.`}
            width={612}
            height={792}
            loading="lazy"
            className="h-auto w-full rounded-xl bg-white ring-1 ring-border"
          />
        </a>
        <iframe
          src={`${site.resumePath}#view=Fit`}
          title={`${site.name}'s résumé (PDF)`}
          loading="lazy"
          className="mt-10 hidden h-[calc(100dvh-12rem)] min-h-[40rem] w-full rounded-xl bg-card ring-1 ring-border md:block"
        />
      </main>
      <Footer showResume={false} />
    </>
  )
}
