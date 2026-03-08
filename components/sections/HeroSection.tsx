'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import dynamic from 'next/dynamic'

const ParticleGlobe = dynamic(() => import('../three/ParticleGlobe'), {
  ssr: false,
  loading: () => null,
})

const stats = [
  { value: '50+', label: 'Projects Delivered' },
  { value: '100%', label: 'Client Satisfaction' },
  { value: '24/7', label: 'Support Available' },
]

export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ background: 'var(--dark)' }}
    >
      {/* Background text */}
      <div
        className="section-bg-text"
        style={{
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          fontSize: 'clamp(8rem, 22vw, 22rem)',
          opacity: 1,
        }}
        aria-hidden
      >
        AMPLIFY
      </div>

      {/* Radial glow */}
      <div className="hero-gradient absolute inset-0" />

      {/* Particle Globe */}
      <ParticleGlobe
        className="absolute inset-0"
        particleCount={3200}
      />

      {/* Content */}
      <div className="relative z-10 px-6 md:px-12 lg:px-20 pt-32 pb-24">
        <div className="max-w-7xl mx-auto">
          {/* Nav hint */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mb-8 flex items-center gap-3"
          >
            <span
              style={{
                display: 'inline-block',
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                background: 'var(--green-glow)',
                boxShadow: '0 0 10px var(--green-glow)',
              }}
            />
            <span
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.75rem',
                letterSpacing: '0.2em',
                color: 'rgba(245,234,208,0.5)',
                textTransform: 'uppercase',
              }}
            >
              Web & App Development Agency
            </span>
          </motion.div>

          {/* Hero headline */}
          <div className="mb-8 overflow-hidden">
            <motion.h1
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.8rem, 7vw, 7rem)',
                fontWeight: 800,
                lineHeight: 1.0,
                letterSpacing: '-0.03em',
                color: 'var(--cream-light)',
                maxWidth: '16ch',
              }}
            >
              Building{' '}
              <em
                style={{
                  fontStyle: 'italic',
                  color: 'var(--green-bright)',
                  textShadow: '0 0 40px rgba(62,199,110,0.3)',
                }}
              >
                Digital
              </em>
              <br />
              Solutions That Matter
            </motion.h1>
          </div>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(0.9rem, 1.5vw, 1.1rem)',
              color: 'rgba(245,234,208,0.5)',
              maxWidth: '44ch',
              lineHeight: 1.7,
              marginBottom: '2.5rem',
            }}
          >
            We empower organisations with AI that turns complex challenges into
            real-world outcomes.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0 }}
            className="flex flex-wrap items-center gap-4"
          >
            <Link href="/contact">
              <button className="btn-primary">
                <span>Start Your Project</span>
              </button>
            </Link>
            <Link href="/services">
              <button className="btn-outline flex items-center gap-2">
                Explore Our Work
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Stats bar */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="relative z-10 px-6 md:px-12 lg:px-20 pb-16"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-12 md:gap-20">
            {stats.map((stat, i) => (
              <div key={stat.label} className="flex flex-col">
                <span className="stat-number">{stat.value}</span>
                <span
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.75rem',
                    color: 'rgba(245,234,208,0.4)',
                    letterSpacing: '0.08em',
                    marginTop: '0.25rem',
                  }}
                >
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Bottom gradient fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background: 'linear-gradient(to top, var(--dark), transparent)',
        }}
      />

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 right-8 md:right-12 flex flex-col items-center gap-2"
      >
        <span
          style={{
            fontSize: '0.65rem',
            letterSpacing: '0.2em',
            color: 'rgba(245,234,208,0.3)',
            textTransform: 'uppercase',
            writingMode: 'vertical-rl',
          }}
        >
          Scroll
        </span>
        <div
          style={{
            width: '1px',
            height: '60px',
            background: 'linear-gradient(to bottom, rgba(34,197,94,0.6), transparent)',
          }}
        />
      </motion.div>
    </section>
  )
}
