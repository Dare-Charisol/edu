'use client'

import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'

const HeroScene = dynamic(() => import('@/components/hero-scene'), {
  ssr: false,
  loading: () => null,
})

export function HeroExperience() {
  const [enabled, setEnabled] = useState(false)
  const [active, setActive] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const smallScreen = window.matchMedia('(max-width: 700px)').matches
    const lowMemory = 'deviceMemory' in navigator && Number((navigator as Navigator & { deviceMemory?: number }).deviceMemory) <= 4
    if (reduced || smallScreen || lowMemory) return
    const element = containerRef.current
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry) return
      setActive(entry.isIntersecting)
      if (!entry.isIntersecting || enabled) return
      const start = () => setEnabled(true)
      window.setTimeout(start, 500)
    }, { rootMargin: '120px' })
    observer.observe(element)
    return () => observer.disconnect()
  }, [enabled])

  return (
    <div ref={containerRef} className="hero-art" aria-label="Abstract metallic 3D form">
      <div className="hero-static-art" aria-hidden="true"><span className="hero-static-orbit" /><span className="hero-static-form" /></div>
      {enabled && <HeroScene active={active} />}
      <div className="hero-art-caption"><span>FORM STUDY / 001</span><span>INTERACTIVE OBJECT</span></div>
    </div>
  )
}
