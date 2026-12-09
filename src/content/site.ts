// Site-wide identity content: name, current roles, contact, and education.
// Do not add claims beyond what the owner has verified.

import { experience } from './experience'

export type SocialLink = {
  label: string
  url: string
}

export type Education = {
  degree: string
  institution: string
  status: string
}

export type ProofPoint = {
  value: string
  label: string
  // In-page anchor for the card or timeline entry the figure comes from.
  href: string
}

export type Site = {
  name: string
  positioning: string
  discipline: string
  capabilities: string[]
  description: string
  availability: string
  proof: ProofPoint[]
  location: string
  email: string
  social: SocialLink[]
  sameAs: string[] // profile URLs for structured data only, not shown in the UI (Kaggle, Credly, Devpost)
  resumePath: string
  resumeImagePath: string
  // The page that shows the PDF in the browser's viewer (src/pages/ResumePage.tsx).
  resumePage: string
  education: Education
  analytics: { cloudflareToken: string }
}

// Derived, never hand-copied: the stale-role bug (Lumulus still reading as
// current after it ended) came from copying experience.ts into this file.
export const currentRoles = experience
  .filter((e) => e.end === 'Present')
  .map((e) => `${e.role} @ ${e.organization}`)

export const site: Site = {
  name: 'Aditya Jadhav',

  // The one claim the page is built around. Not a new assertion: it is the
  // thread already running through the work. Talk-to-Robot isolates where
  // LLM grounding breaks, Synthetic-to-Real measures where models fail on
  // real data, WatchTower catches production errors, and the UC San Diego
  // role is authorized penetration testing and control-gap assessment.
  positioning: 'I build software and find where it breaks.',

  // The framing that sits under the name, the way a studio states its
  // discipline. Narrower than the roles list, broader than any single project.
  discipline: 'Software engineer, AI systems and security',

  // What he actually works on, each traceable to a project or a role in this
  // file's siblings. Not aspirational, and not a skills dump: the skills list
  // in About already serves that purpose. Multi-agent traces to TravelAGNTCY,
  // computer vision to Synthetic-to-Real, evaluation
  // to Talk-to-Robot, observability to WatchTower, and the last two to the
  // UC San Diego role. Do not add a seventh. Penetration testing and NIST SP
  // 800-171 were confirmed by the owner on 2026-10-06 as publishable provided
  // no UC San Diego systems are named. Never name one.
  capabilities: [
    'Multi-agent LLM systems',
    'Computer vision pipelines',
    'Model evaluation and failure analysis',
    'Production observability tooling',
    'Penetration testing',
    'Security compliance (NIST SP 800-171)',
  ],

  // Also the meta description: src/lib/head.ts generates the head tags from it.
  description:
    'Aditya Jadhav builds software and finds where it breaks. Software engineering and security work. Graduating June 2027 and open to new-grad roles.',

  // Senior year, so this is new-grad recruiting rather than internships.
  availability: 'Graduating June 2027. Open to new-grad software engineering roles.',

  // Numbers that already appear inside project and experience bullets,
  // surfaced where a recruiter actually reads them. Every one is verifiable
  // from a linked repository or the experience entries below.
  proof: [
    { value: '11', label: 'engineers led on WatchTower', href: '#project-watchtower' },
    { value: 'Under 5 min', label: 'for a 15 to 20 min task at Lumulus', href: '#experience-lumulus' },
    { value: '0.9175', label: 'mAP, Kaggle sim-to-real detection', href: '#project-sim2real' },
    // Exactly the three projects with an `award` in projects.ts.
    { value: '3x', label: 'hackathon winner', href: '#work' },
  ],

  location: 'San Diego, CA',
  email: 'aditya.jadhav7910@gmail.com',
  social: [
    { label: 'GitHub', url: 'https://github.com/AdityaJadhav17' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/adityajadhav17/' },
  ],
  sameAs: ['https://www.kaggle.com/adityajadhav2622', 'https://www.credly.com/users/aditya-jadhav.57d69647', 'https://devpost.com/a6jadhav'],
  resumePath: '/Aditya_Jadhav_Resume.pdf',
  resumeImagePath: '/Aditya_Jadhav_Resume.svg',
  resumePage: '/resume/',
  education: {
    degree: 'B.S. Computer Science',
    institution: 'UC San Diego',
    status: 'Expected June 2027',
  },

  // Public beacon token from the Cloudflare Web Analytics dashboard. It is
  // not a secret (it ships in the page). Empty disables analytics: the build
  // adds no script and leaves the CSP untouched.
  analytics: { cloudflareToken: '36afcab86d3e48469ade27b70918544a' },
}
