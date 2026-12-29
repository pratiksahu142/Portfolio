import { fireEvent, render, screen, within } from '@testing-library/react'
import '@testing-library/jest-dom'
import App from './App'
import { experience } from './data/experience'
import { projects } from './data/projects'

test('renders the latest role and links every navigation item to a section', () => {
  render(<App/>)
  const hero = document.getElementById('home')
  expect(hero).toHaveTextContent(experience[0].role)
  expect(hero).toHaveTextContent(experience[0].name)
  for (const link of within(screen.getByRole('navigation')).getAllByRole('link')) {
    expect(document.querySelector(link.hash)).toBeInTheDocument()
  }
  expect(within(document.getElementById('portfolio')).getAllByRole('link')).toHaveLength(projects.filter(project => project.codeurl).length)
})

test('opens the menu with focus and returns focus on Escape', () => {
  render(<App/>)
  const menu = screen.getByRole('button', { name: 'Toggle navigation' })
  fireEvent.click(menu)
  expect(screen.getByRole('link', { name: 'Home' })).toHaveFocus()
  fireEvent.keyDown(document.activeElement, { key: 'Escape' })
  expect(menu).toHaveFocus()
  expect(menu).toHaveAttribute('aria-expanded', 'false')
})

test('keeps every project visible and only links available repositories', () => {
  render(<App/>)
  const section = within(document.getElementById('portfolio'))
  for (const project of projects) {
    const heading = section.getByRole('heading', { name: project.name })
    expect(heading.closest('a')?.getAttribute('href')).toBe(project.codeurl)
  }
})

test('switches themes and stores the preference', () => {
  render(<App/>)
  fireEvent.click(screen.getByRole('button', { name: 'Use light theme' }))
  expect(document.documentElement).toHaveAttribute('data-theme', 'light')
  expect(localStorage.getItem('theme')).toBe('light')
  fireEvent.click(screen.getByRole('button', { name: 'Use dark theme' }))
  expect(localStorage.getItem('theme')).toBe('dark')
})
