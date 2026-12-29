import { certifications } from '@/content/certifications'
import { site } from '@/content/site'
import { Reveal } from '@/components/motion/Reveal'

// Skills grouped for scanning. Matched to the owner's resumes on 2026-12-29.
const SKILL_GROUPS: { group: string; items: string[] }[] = [
  {
    group: 'Languages',
    items: ['Python', 'TypeScript', 'JavaScript', 'C++', 'Java', 'C#', 'SQL', 'Bash', 'HTML/CSS'],
  },
  {
    group: 'AI and ML',
    items: ['LLM evaluation', 'LLM security testing', 'LangGraph', 'Claude API', 'Gemini API', 'PyTorch', 'YOLOv8', 'OpenCV', 'Stable-Baselines3'],
  },
  {
    group: 'Web, backend and desktop',
    items: ['React', 'Next.js', 'Node.js', 'FastAPI', 'ASP.NET Core', 'PostgreSQL', 'Supabase', 'Prisma', 'Clerk', 'Qt'],
  },
  {
    group: 'Security',
    items: ['Burp Suite', 'Nmap', 'OWASP Top 10', 'MITRE ATT&CK', 'MITRE ATLAS', 'NIST SP 800-171', 'CMMC'],
  },
  {
    group: 'Tools and cloud',
    items: ['Git', 'GitHub Actions', 'Docker', 'AWS', 'Linux', 'Playwright', 'Jest', 'Vitest'],
  },
]

// Says what the hero and Experience do not. Rewritten 2026-12-29 from facts on
// the project pages.
const ABOUT_PARAGRAPH =
  "I'm a computer science student at UC San Diego, and I like building a system and then " +
  'hunting for the input that breaks it. On Talk-to-Robot, that hunt ended at the language ' +
  "model's grounding, while the robot's controller held up. On WatchTower it led back to my " +
  'own code: after the course ended I found three access-control holes I had written, and ' +
  'closed them. My security job at UC San Diego puts the same habit to work on AI tools.'

// About: one condensed paragraph (was three), skills as font-mono tags
// matching ProjectCard's stack-tag treatment, and education pulled from
// site.ts rather than hardcoded.
export function About() {
  return (
    <Reveal as="section" id="about" className="py-16 md:py-20">
      <div className="container-site">
        <Reveal.Item>
          <h2 className="section-title">About</h2>
        </Reveal.Item>

        {/* Phone order is paragraph, credentials, skills: a recruiter should not
            scroll past five groups of tags to find the degree. */}
        <div className="mt-8 grid gap-8 md:mt-12 md:grid-cols-[3fr_2fr] md:grid-rows-[auto_1fr] md:gap-x-10">
          <Reveal.Item>
            <p className="max-w-2xl text-base text-foreground">{ABOUT_PARAGRAPH}</p>
          </Reveal.Item>

          <div className="space-y-6 md:col-start-2 md:row-span-2 md:row-start-1">
            <Reveal.Item>
              <div>
                <h3 className="label">
                  Education
                </h3>
                <p className="mt-3 text-sm text-foreground">
                  {site.education.degree}, {site.education.institution}
                </p>
                <p className="text-xs text-muted-foreground">{site.education.status}</p>
              </div>
            </Reveal.Item>

            {/* Certifications live here rather than in their own section.
                They are supporting credentials, not headline proof, and a
                full section for them sat between About and the contact CTA
                where it competed with the call to action. */}
            <Reveal.Item>
              <div>
                <h3 className="label">
                  Certifications
                </h3>
                <ul className="mt-3 space-y-3">
                  {certifications.map((cert) => (
                    <li key={cert.id} className="flex items-start gap-3">
                      <div className="flex-none rounded-md bg-card p-1 shadow-sm">
                        <img
                          src={cert.badge}
                          alt=""
                          width={28}
                          height={28}
                          loading="lazy"
                          className="size-7 object-contain"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm leading-snug text-foreground">{cert.title}</p>
                        <p className="text-xs text-muted-foreground tabular-nums">
                          {cert.issuer} · {cert.year} ·{' '}
                          <a
                            href={cert.verify}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="relative text-foreground underline underline-offset-2 hover:decoration-2 after:absolute after:-inset-x-2 after:-inset-y-3 after:content-['']"
                          >
                            Verify
                          </a>
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal.Item>
          </div>

          <Reveal.Item>
            <div className="space-y-4">
              {SKILL_GROUPS.map(({ group, items }) => (
                <div key={group}>
                  <h3 className="label">{group}</h3>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {items.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-md border border-border bg-muted px-2 py-0.5 font-mono text-xs text-muted-foreground"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal.Item>
        </div>
      </div>
    </Reveal>
  )
}
