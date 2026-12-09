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
  expect(screen.getByTitle(/résumé \(PDF\)/)).toHaveAttribute('src', `${site.resumePath}#view=FitH`)
})
