// Work/leadership experience, newest first by END date, with an ongoing
// role sorting above one that finished later. Start date is the wrong key:
// it buried the current UC San Diego role under a summer internship that
// started later but has already ended. Matches the resume ordering.
//
// The Lumulus Technologies entry uses only the company name, the job title
// and highlights the company has approved, in approximately their given
// wording. Do not add detail beyond that list.
//
// Work highlights match the owner's resume bullets (his call, 2026-12-29);
// change both together. UC San Diego: never name an internal system, and of
// the 17 plugin findings none was fixed as of Oct 2026, so never say they were.

export type Experience = {
  // Anchor suffix: the entry renders as #experience-<id> (hero stats link to it).
  id: string
  // 'leadership' (the two Irvine Valley College clubs) renders below the paid
  // roles under its own subheading; order within and across groups is unchanged.
  group: 'work' | 'leadership'
  organization: string
  role: string
  start: string
  end: string
  location?: string
  highlights: string[]
}

export const experience: Experience[] = [
  {
    organization: 'UC San Diego (ITS)',
    role: 'Security Engineer',
    id: 'uc-san-diego-its',
    group: 'work',
    start: 'Dec 2025',
    end: 'Present',
    highlights: [
      'Ran an authorized penetration test of an internal LLM web app with Burp Suite and Nmap, mapped to the OWASP Top 10 and MITRE ATT&CK, and reported 6 configuration and access control findings with remediation steps; 3 are now fixed',
      "Probed an AI assistant's Microsoft 365 email plugin in a local harness under authorized scope and sent its engineering owners 17 findings, mapped to MITRE ATLAS, with remediation recommendations under responsible disclosure",
      'Found access control and configuration management gaps by assessing the System Security Plan for a CUI enclave against NIST SP 800-171 and CMMC controls and mapping them to DFARS 252.204-7012 requirements',
    ],
  },
  {
    organization: 'Lumulus Technologies',
    role: 'Software Engineering Intern',
    id: 'lumulus',
    group: 'work',
    start: 'Jun 2026',
    end: 'Sep 2026',
    highlights: [
      'Brought a 15 to 20 minute task down to under 5 minutes by replacing a legacy internal tool and a paid third-party subscription with a Python/Qt Windows application for configuring USB-connected hardware devices',
      'Validated read/write and data-integrity logic against published industry specifications as the sole engineer, shipped it with tests and documentation, then added CI/CD and a self-updating installer that replaced manual downloads',
      "Delivered the company's first customer-facing application, sharing most of its logic with the internal tool, covered by tests and documentation",
    ],
  },
  {
    organization: 'NutrifitWorld',
    role: 'Software Engineering Intern',
    id: 'nutrifitworld',
    group: 'work',
    start: 'Jun 2025',
    end: 'Oct 2025',
    highlights: [
      "Cut manual operations 40% and raised client engagement 25% by rebuilding the client's business platform on GoHighLevel with CRM automation, scheduling and customer management workflows, plus custom JavaScript and CSS",
      'Lifted lead conversion 20% by replacing ad hoc reporting with analytics dashboards and automated pipelines that track user behavior and campaign performance',
    ],
  },
  {
    organization: 'Irvine Valley College',
    role: 'Founder & President, AI Club',
    id: 'ai-club',
    group: 'leadership',
    start: 'Aug 2024',
    end: 'Jun 2025',
    highlights: [
      "Founded and expanded IVC's first AI-focused club, growing membership to over 150",
      'Organized 5+ workshops and projects averaging 30 attendees, covering machine learning, computer vision, and NLP',
      'Secured $2,000 in sponsorships to support practical AI projects and interdisciplinary collaborations',
    ],
  },
  {
    organization: 'Irvine Valley College',
    role: 'Board Member, Cybersecurity Club',
    id: 'cybersecurity-club',
    group: 'leadership',
    start: 'Aug 2023',
    end: 'Jun 2025',
    highlights: [
      'Held both Outreach Officer and Treasurer roles, onboarding new members and managing the club budget',
      'Led 5+ hands-on workshops on penetration testing and network defense for 30+ members',
      'Mentored 20+ students through ethical hacking labs',
    ],
  },
]
