'use client'

import dynamic from 'next/dynamic'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { portrait } from '@/lib/media'

const OceanScene = dynamic(() => import('./ocean-scene'), { ssr: false })

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

/** Lazy, pausable 3D hero background with a graceful static fallback. */
export function HeroScene() {
  const reduce = useReducedMotion() ?? false
  const box = useRef<HTMLDivElement>(null)
  const [gl, setGl] = useState<boolean | null>(null)
  const [visible, setVisible] = useState(true)
  const [lite, setLite] = useState(false)

  useEffect(() => {
    setGl(hasWebGL())
    const small = window.matchMedia('(max-width: 767px)').matches
    const weak = (navigator.hardwareConcurrency ?? 8) <= 4
    setLite(small || weak)
  }, [])

  useEffect(() => {
    const el = box.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={box} className="absolute inset-0 bg-[linear-gradient(180deg,#0a1c28_0%,#1b3a52_55%,#e9a05f_100%)]" aria-hidden="true">
      {gl === false && (
        <Image src={portrait.src} alt="" fill priority sizes="100vw" className="object-cover opacity-40" style={{ objectPosition: portrait.focus }} />
      )}
      {gl && <OceanScene reduced={reduce} visible={visible} lite={lite} />}
    </div>
  )
}
