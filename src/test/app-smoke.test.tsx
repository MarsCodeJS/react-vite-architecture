import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { App } from '@/app/app'

describe('app smoke', () => {
  it('renders app root and login screen', async () => {
    render(<App />)

    expect(screen.getByTestId('app-root')).toBeInTheDocument()
    expect(await screen.findByRole('heading', { name: 'Sign in' })).toBeInTheDocument()
  })
})
