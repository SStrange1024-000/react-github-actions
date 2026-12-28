// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('App', () => {
  it('renders headings and contributor name from state', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', { level: 1, name: /github actions with react/i })
    ).toBeInTheDocument()

    expect(
      screen.getByRole('heading', { level: 2, name: /^code written by shubh$/i })
    ).toBeInTheDocument()

    expect(
      screen.getByRole('heading', { level: 2, name: /^code written by test pr branch$/i })
    ).toBeInTheDocument()

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /code written by another contributor shubh to test eslint/i,
      })
    ).toBeInTheDocument()
  })
})