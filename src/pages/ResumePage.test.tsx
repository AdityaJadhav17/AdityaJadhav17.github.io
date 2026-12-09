import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { afterEach, expect, test } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import { ResumePage } from './ResumePage'
import { site } from '@/content/site'

afterEach(cleanup)

test('offers the PDF to download, to open, and embedded', () => {
  render(<ResumePage />)
  expect(screen.getByRole('heading', { level: 1, name: 'Résumé' })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'Download PDF' })).toHaveAttribute('download')
  const open = screen.getByRole('link', { name: 'Open in new tab' })
  expect(open).toHaveAttribute('href', site.resumePath)
  expect(open).toHaveAttribute('target', '_blank')
  expect(screen.getByTitle(/résumé \(PDF\)/)).toHaveAttribute('src', `${site.resumePath}#view=Fit`)
  const image = screen.getByAltText(/résumé\. Tap to open the PDF/)
  expect(image).toHaveAttribute('src', site.resumeImagePath)
  expect(image.closest('a')).toHaveAttribute('href', site.resumePath)
})

// Phones see public/Aditya_Jadhav_Resume.svg, not the PDF. When the PDF
// changes, regenerate the SVG and paste the new hash here:
//   pdftocairo -svg public/Aditya_Jadhav_Resume.pdf public/Aditya_Jadhav_Resume.svg
//   sha256sum public/Aditya_Jadhav_Resume.pdf
test('the phone SVG was rendered from the current résumé PDF', () => {
  const hash = createHash('sha256').update(readFileSync('public/Aditya_Jadhav_Resume.pdf')).digest('hex')
  expect(hash, 'résumé PDF changed: regenerate the SVG (see comment above)').toBe(
    'd995eb1d8e352ff26fba8fb812c7a4c6af49a319817dacef536e72a21f6958f5',
  )
})
