import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, test } from 'vitest'
import App from './App'

function renderApp() {
  render(<App />)

  return {
    searchInput: screen.getByLabelText(/search products/i),
    selectCategory: (name) => {
      fireEvent.click(screen.getByRole('button', { name: /filter by category/i }))
      fireEvent.click(screen.getByRole('option', { name }))
    },
  }
}

describe('App', () => {
  test('displays all products when category is All and search is empty', () => {
    renderApp()

    expect(screen.getByText('Laptop')).toBeInTheDocument()
    expect(screen.getByText('Headphones')).toBeInTheDocument()
    expect(screen.getByText('T-shirt')).toBeInTheDocument()
    expect(screen.getByText('Shoes')).toBeInTheDocument()
    expect(screen.getByText('Coffee Mug')).toBeInTheDocument()
  })

  test('filters products by search term', () => {
    const { searchInput } = renderApp()

    fireEvent.change(searchInput, { target: { value: 'shoe' } })

    expect(screen.getByText('Shoes')).toBeInTheDocument()
    expect(screen.queryByText('Laptop')).not.toBeInTheDocument()
  })

  test('filters products by selected category', () => {
    const { selectCategory } = renderApp()

    selectCategory('Electronics')

    expect(screen.getByText('Laptop')).toBeInTheDocument()
    expect(screen.getByText('Headphones')).toBeInTheDocument()
    expect(screen.queryByText('T-shirt')).not.toBeInTheDocument()
  })

  test('applies search and category filters together', () => {
    const { searchInput, selectCategory } = renderApp()

    fireEvent.change(searchInput, { target: { value: 't' } })
    selectCategory('Clothing')

    expect(screen.getByText('T-shirt')).toBeInTheDocument()
    expect(screen.queryByText('Shoes')).not.toBeInTheDocument()
  })

  test('shows an empty state when no products match', () => {
    const { searchInput, selectCategory } = renderApp()

    fireEvent.change(searchInput, { target: { value: 'phone' } })
    selectCategory('Clothing')

    expect(screen.getByText('No products found')).toBeInTheDocument()
    expect(screen.queryByText('Headphones')).not.toBeInTheDocument()
  })
})