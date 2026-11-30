'use client'

import Link from 'next/link'
import { useState } from 'react'

const links = [
  { href: '/#work', label: 'Selected work' },
  { href: '/#about', label: 'About' },
  { href: '/#services', label: 'Services' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <Link href="/" className="wordmark" aria-label="Afterform home">AF<span>®</span></Link>
      <nav className={open ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
        {links.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>)}
      </nav>
      <a className="header-contact" href="/#contact"><span className="availability-dot" /> Available for select projects <span aria-hidden="true">↗</span></a>
      <button className="menu-toggle" type="button" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
        <span /><span />
      </button>
    </header>
  )
}
