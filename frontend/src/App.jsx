import React from 'react'
import { SearchProvider } from './context/SearchContext'
import HomePage from './pages/HomePage'
import './styles/components.css'
import './styles/responsive.css'

export default function App() {
  return (
    <SearchProvider>
      <HomePage />
    </SearchProvider>
  )
}


