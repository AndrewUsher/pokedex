import { Link } from 'gatsby'
import React from 'react'

const Layout = ({ children }) => (
  <div className="min-h-screen bg-[#d3d3d3]">
    <header className="mb-4 bg-[#3b4cca] px-4 py-3 shadow-sm">
      <h1 className="m-0 text-3xl font-bold leading-tight text-white"><Link to="/">Pokedex</Link></h1>
    </header>
    {children}
  </div>
)

export { Layout }
