'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import dynamic from 'next/dynamic'

const DotWorldMap = dynamic(() => import('../three/DotWorldMap'), {
  ssr: false,
  loading: () => null,
})

const highlights = [
  { label: 'Founded', value: '2020' },
  { label: 'Team Size', value: '12+' },
  { label: 'Countries Served', value: '8' },
  { label: 'Technologies', value: '20+' },
]

export default function AboutSection() {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true })

  return (
    <section
      ref={ref}
      id="about"
      className="relative min-h-screen overflow-hidden py-24"
      style={{ background: 'var(--dark-3)' }}
    >
      {/* Background text */}
      <div
        className="section-bg-text"
        style={{ top: '50%', right: '-5%', transform: 'translateY(-50%)' }}
        aria-hidden
      >
        ABOUT
      </div>

      <div className="relative z-10 px-6 md:px-12 lg:px-20 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-screen py-24">
          {/* Left: Dot world map */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.0 }}
            className="relative"
            style={{ height: '420px' }}
          >
            <DotWorldMap className="absolute inset-0" />

            {/* Glow under map */}
            <div
              className="absolute bottom-0 left-1/2 -translate-x-1/2"
              style={{
                width: '60%',
                height: '40px',
                background: 'radial-gradient(ellipse at center, rgba(34,197,94,0.15), transparent)',
                filter: 'blur(20px)',
              }}
            />
          </motion.div>

          {/* Right: Content */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.75rem',
                letterSpacing: '0.2em',
                color: 'var(--green-bright)',
                textTransform: 'uppercase',
                display: 'block',
                marginBottom: '1.5rem',
              }}
            >
              Who we are
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                fontWeight: 800,
                color: 'var(--cream)',
                letterSpacing: '-0.03em',
                lineHeight: 1.1,
                marginBottom: '1.5rem',
              }}
            >
              Built by builders,<br />for bold brands.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.95rem',
                color: 'rgba(245,234,208,0.5)',
                lineHeight: 1.8,
                marginBottom: '1.5rem',
              }}
            >
              Founded by engineers and designers who were tired of mediocre
              digital products. Amplify exists to raise the bar — we set out
              to make technology accessible, human, and visually inspiring.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.95rem',
                color: 'rgba(245,234,208,0.5)',
                lineHeight: 1.8,
                marginBottom: '3rem',
              }}
            >
              Every project starts with a deep understanding of your business
              goals. We then craft solutions that don't just look stunning — they
              perform, scale, and deliver measurable results.
            </motion.p>

            {/* Key highlights */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.7rem',
                  letterSpacing: '0.2em',
                  color: 'rgba(245,234,208,0.3)',
                  textTransform: 'uppercase',
                  marginBottom: '1.5rem',
                }}
              >
                Key highlights
              </div>
              <div className="grid grid-cols-2 gap-6">
                {highlights.map((h, i) => (
                  <motion.div
                    key={h.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.5 + i * 0.08 }}
                    className="glass-card rounded-xl p-4"
                  >
                    <div
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.8rem',
                        fontWeight: 800,
                        color: 'var(--cream)',
                        lineHeight: 1,
                        marginBottom: '0.25rem',
                      }}
                    >
                      {h.value}
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: '0.75rem',
                        color: 'rgba(245,234,208,0.4)',
                        letterSpacing: '0.05em',
                      }}
                    >
                      {h.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
