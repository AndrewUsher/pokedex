import { Link } from 'gatsby'
import React from 'react'

const Layout = ({ children }) => (
  <>
    <header className="header">
      <h1><Link to="/">Pokedex</Link></h1>
    </header>
    {children}
  </>
)

export { Layout }
