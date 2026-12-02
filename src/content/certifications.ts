// Certifications, newest first. Owner decision: only proctored certifications
// are listed (AWS, GitHub); the IBM SkillsBuild badges were dropped. Do not
// re-add them.

export type Certification = {
  id: string
  title: string
  issuer: string
  year: string
  badge: string
  pdf?: string
  verify: string
}

export const certifications: Certification[] = [
  {
    id: 'github-foundations',
    title: 'GitHub Foundations',
    // Microsoft issues GitHub's certifications; passed 7 November 2026, credential ID A1305017D3723A75.
    issuer: 'Microsoft',
    year: '2026',
    badge: '/badges/github-foundations.webp',
    verify: 'https://learn.microsoft.com/en-us/users/adityajadhav-7551/credentials/a1305017d3723a75',
  },
  {
    id: 'aws-cloud-practitioner',
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    year: '2026',
    badge: '/badges/aws-cloud-practitioner.webp',
    verify: 'https://www.credly.com/badges/09d1646f-ca09-46fd-926b-6af8d878fb26/public_url',
  },
  {
    id: 'aws-ai-practitioner',
    title: 'AWS Certified AI Practitioner',
    issuer: 'Amazon Web Services',
    year: '2026',
    badge: '/badges/aws-ai-practitioner.webp',
    verify: 'https://www.credly.com/badges/e761ec4f-7806-4d0f-b497-303cc5533086/public_url',
  },
]
