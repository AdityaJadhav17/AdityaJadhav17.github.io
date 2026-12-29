import type { CSSProperties, MouseEvent } from 'react'
import { FileText } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { HeroPortrait } from '@/components/sections/HeroPortrait'
import { Button } from '@/components/ui/button'
import { openHashTarget } from '@/lib/hash'
import { currentRoles, site } from '@/content/site'

// lucide-react ships no brand marks, so these glyphs come from react-icons.
// The résumé is the one primary action; the two profiles are secondary.
const profiles = [
  { ...site.social.find((link) => link.label === 'GitHub')!, Icon: FaGithub },
  { ...site.social.find((link) => link.label === 'LinkedIn')!, Icon: FaLinkedin },
]

// Hero entrance step: the .hero-in CSS class staggers by --i (theme.css).
const step = (i: number) => ({ '--i': i }) as CSSProperties

// A proof link opens the project's <details> as well as scrolling to it (the
// hash itself does the scroll, and still works with JS off).
const openDetails = (e: MouseEvent<HTMLAnchorElement>) =>
  openHashTarget(e.currentTarget.getAttribute('href')!)

// Hero: a multi-column editorial composition rather than a centred stack.
//
// One CSS grid drives both layouts. The DOM order below is the mobile
// reading order: identity, claim, availability, actions, proof, portrait, then
// the supporting metadata. That puts the claim, the primary CTA and all three
// figures in the first phone screen instead of under a tall portrait. The
// claim is only capped to 14ch at `lg`; below that it fills the width so it
// sets in three lines on a 390px phone. From `md` (tablets, phones on their
// side) the portrait sits beside that stack and the capabilities run
// underneath, so the first tablet screen reaches the work. At `lg` the same children
// are placed explicitly by row and column: metadata across the top, the claim
// directly under it, availability and actions beneath the claim, proof under
// the actions, portrait absolutely positioned behind the right half.
//
// Height: the design brief says never `100vh`, which excludes mobile browser
// chrome and causes a jump on load. It is `calc(100dvh-4rem-1px)` rather than
// a plain `100dvh` because Navbar.tsx is `sticky` and therefore still in
// flow: a full-dvh hero underneath it ends 65px below the fold and crops the
// portrait. The 4rem is the header's `h-16` and the 1px its `border-b`. Keep
// both in sync with Navbar.tsx.
//
// Width: the same container-site as the header and every section, so the
// name, the section titles and the footer all start on one left edge. The
// portrait is absolutely positioned inside it.
export function Hero() {
  return (
    <section
      id="home"
      className="container-site relative grid grid-cols-1 content-start gap-y-5 overflow-hidden pt-8 pb-16 sm:gap-y-6 md:grid-cols-[minmax(0,1fr)_20rem] md:gap-x-8 lg:min-h-[calc(100dvh-4rem-1px)] lg:grid-cols-4 lg:content-stretch lg:grid-rows-[auto_auto_auto_auto_1fr] lg:gap-y-0 lg:py-12"
    >
      {/* Identity */}
      <div style={step(0)} className="hero-in relative z-10 lg:col-span-2 lg:col-start-1 lg:row-start-1">
        <h1 className="font-heading text-3xl font-bold tracking-tight text-foreground lg:text-4xl">
          {site.name}
        </h1>
        <p className="label mt-2">
          {site.discipline}
        </p>
        {/* Below lg the Currently block sits under the portrait, a screen away. */}
        <p className="mt-1 text-sm text-foreground lg:hidden">{currentRoles[0]}</p>
      </div>

      {/* The claim. The single most important sentence on the site, so it is
          the largest element and it stays in the accessibility tree. z-10
          puts it in front of the portrait, which is what makes the two read
          as one composition rather than a photo with a caption. */}
      <p
        style={step(1)}
        className="hero-in relative z-10 font-heading text-[clamp(2rem,5vw,4rem)] lg:text-[clamp(3.5rem,5.2vw,4.2rem)] leading-[0.95] font-bold tracking-tight text-balance text-foreground uppercase lg:col-span-2 lg:col-start-1 lg:row-start-2 lg:mt-8 lg:max-w-[14ch]"
      >
        {site.positioning}
      </p>

      {/* Availability. Confined to the left two columns at lg: the portrait
          sits over the right half there, and text set over the subject's arms
          is unreadable in both themes. */}
      <p
        style={step(2)}
        className="hero-in relative z-10 max-w-sm text-sm leading-relaxed text-muted-foreground lg:col-span-2 lg:col-start-1 lg:row-start-3 lg:mt-8"
      >
        {site.availability}
      </p>

      {/* Actions. Not animated: the primary CTA is visible from first paint.
          Phone: all three share one row, the profiles as icons. */}
      <div className="relative z-10 grid grid-cols-[1fr_auto_auto] gap-3 sm:flex sm:flex-wrap sm:items-center lg:col-span-2 lg:col-start-1 lg:row-start-4 lg:mt-6">
        <Button asChild size="lg" className="h-11">
          <a href={site.resumePage}>
            <FileText aria-hidden="true" />
            View résumé
          </a>
        </Button>

        {profiles.map(({ label, url, Icon }) => (
          <Button key={label} asChild variant="outline" size="lg" className="h-11 min-w-12">
            <a href={url} target="_blank" rel="noopener noreferrer">
              <Icon aria-hidden="true" className="size-5 sm:size-4" />
              <span className="sr-only sm:not-sr-only">{label}</span>
            </a>
          </Button>
        ))}
      </div>

      {/* Proof. A recruiter who reads nothing else should still leave with a
          number. Phone: one row per figure, so no label wraps past two lines, and it
          sits right under the actions so all four show in the first screen
          (the phone-only gap-y-5 on the section is what makes the fourth fit at 664px).
          Left two columns at lg, for the same reason as availability. */}
      <ul
        style={step(4)}
        className="hero-in relative z-10 flex flex-col sm:flex-row sm:flex-wrap sm:gap-x-8 sm:gap-y-4 md:grid md:grid-cols-2 lg:col-span-2 lg:flex lg:col-start-1 lg:row-start-5 lg:mt-10 lg:self-start"
      >
        {site.proof.map((point) => (
          <li key={point.label} className="sm:max-w-[12rem] sm:flex-1">
            <a
              href={point.href}
              onClick={openDetails}
              className="group flex min-h-11 items-center gap-4 sm:block sm:min-h-0"
            >
              <p className="w-32 shrink-0 whitespace-nowrap text-xl font-semibold text-accent-ink tabular-nums underline-offset-4 group-hover:underline group-focus-visible:underline sm:w-auto">
                {point.value}
              </p>
              <p className="text-sm leading-snug text-muted-foreground sm:mt-1">{point.label}</p>
            </a>
          </li>
        ))}
      </ul>

      {/* Portrait. Absolute at lg only, so at mobile widths it sits in flow
          here in the reading order instead of overlapping the text stack. */}
      <HeroPortrait />

      {/* Current roles */}
      {/* The two metadata columns span the identity and claim rows and sit
          at the top of them, so their height no longer sets the identity
          row's: the claim starts right under the name. */}
      <div style={step(3)} className="hero-in relative z-10 hidden lg:block lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:self-start">
        <p id="hero-currently" className="label">Currently</p>
        <ul aria-labelledby="hero-currently" className="mt-3 space-y-1.5">
          {currentRoles.map((role) => (
            <li key={role} className="text-sm leading-snug text-foreground">
              {role}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-muted-foreground">{site.location}</p>
      </div>

      {/* Capabilities */}
      <div style={step(3)} className="hero-in relative z-10 md:col-span-2 lg:col-span-1 lg:col-start-4 lg:row-span-2 lg:row-start-1 lg:self-start">
        <p className="label">Capabilities</p>
        <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-1.5 md:grid-cols-[auto_auto_auto] md:justify-between lg:grid-cols-1">
          {site.capabilities.map((capability) => (
            <li key={capability} className="text-sm leading-snug text-muted-foreground">
              {capability}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
