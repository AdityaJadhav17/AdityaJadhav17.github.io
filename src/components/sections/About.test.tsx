import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { About } from './About'
import { Footer } from '@/components/layout/Footer'

const GROUPS: Record<string, string[]> = {
  Languages: ['Python', 'TypeScript', 'JavaScript', 'C++', 'Java', 'C#', 'SQL', 'Bash', 'HTML/CSS'],
  'AI and ML': ['LLM evaluation', 'LLM security testing', 'LangGraph', 'Claude API', 'Gemini API', 'PyTorch', 'YOLOv8', 'OpenCV', 'Stable-Baselines3'],
  'Web, backend and desktop': ['React', 'Next.js', 'Node.js', 'FastAPI', 'ASP.NET Core', 'PostgreSQL', 'Supabase', 'Prisma', 'Clerk', 'Qt'],
  Security: ['Burp Suite', 'Nmap', 'OWASP Top 10', 'MITRE ATT&CK', 'MITRE ATLAS', 'NIST SP 800-171', 'CMMC'],
  'Tools and cloud': ['Git', 'GitHub Actions', 'Docker', 'AWS', 'Linux', 'Playwright', 'Jest', 'Vitest'],
}

describe('About skills', () => {
  it('renders the five group labels with every item once, under its group', () => {
    render(<About />)
    for (const [group, items] of Object.entries(GROUPS)) {
      const heading = screen.getByRole('heading', { name: group })
      const list = heading.nextElementSibling as HTMLElement
      expect(Array.from(list.querySelectorAll('li')).map((li) => li.textContent)).toEqual(items)
    }
  })
})

describe('Footer', () => {
  it('has no "All rights reserved" line but keeps Back to top', () => {
    render(<Footer />)
    expect(screen.queryByText(/all rights reserved/i)).toBeNull()
    expect(screen.getByRole('button', { name: /back to top/i })).toBeTruthy()
  })
})
