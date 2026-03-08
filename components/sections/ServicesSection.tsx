'use client'

import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import dynamic from 'next/dynamic'
import Link from 'next/link'

const ParticleGlobe = dynamic(() => import('../three/ParticleGlobe'), {
  ssr: false,
  loading: () => null,
})

const services = [
  {
    id: '01',
    title: 'Web Development',
    description:
      'Blazing-fast, SEO-optimised web experiences built with Next.js, React, and modern stacks. From landing pages to complex SaaS platforms.',
    tech: ['Next.js', 'React', 'TypeScript', 'Node.js'],
    icon: '⬡',
  },
  {
    id: '02',
    title: 'Mobile App Development',
    description:
      'Cross-platform iOS and Android apps with React Native. Native performance, beautiful UI, seamless user experience.',
    tech: ['React Native', 'Expo', 'Swift', 'Kotlin'],
    icon: '◈',
  },
  {
    id: '03',
    title: 'UI/UX Design',
    description:
      'Research-driven interfaces that convert. Every pixel crafted with intention, from wireframes to high-fidelity prototypes.',
    tech: ['Figma', 'Prototyping', 'User Research', 'Design Systems'],
    icon: '◇',
  },
  {
    id: '04',
    title: 'Backend & API',
    description:
      'Scalable server architecture, REST and GraphQL APIs, database design, and cloud infrastructure that handles any load.',
    tech: ['Node.js', 'PostgreSQL', 'AWS', 'Docker'],
    icon: '◈',
  },
  {
    id: '05',
    title: 'AI Integration',
    description:
      'Embed cutting-edge AI into your product. From LLM integrations to custom ML models — real intelligence, real results.',
    tech: ['OpenAI', 'LangChain', 'Python', 'TensorFlow'],
    icon: '◉',
  },
]

export default function ServicesSection() {
  const [active, setActive] = useState(0)
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true })

  return (
    <section
      ref={ref}
      className="relative min-h-screen overflow-hidden py-24"
      style={{ background: 'var(--dark-2)' }}
    >
      {/* Background text */}
      <div
        className="section-bg-text"
        style={{ top: '50%', left: '-5%', transform: 'translateY(-50%)' }}
        aria-hidden
      >
        SERVICES
      </div>

      <div className="section-gradient-left absolute inset-0" />

      <div className="relative z-10 px-6 md:px-12 lg:px-20 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <span
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.75rem',
                letterSpacing: '0.2em',
                color: 'var(--green-bright)',
                textTransform: 'uppercase',
                display: 'block',
                marginBottom: '1rem',
              }}
            >
              What we do
            </span>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2rem, 5vw, 4rem)',
                fontWeight: 800,
                color: 'var(--cream)',
                letterSpacing: '-0.03em',
                lineHeight: 1.1,
              }}
            >
              Our Services
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.9rem',
              color: 'rgba(245,234,208,0.45)',
              maxWidth: '36ch',
              lineHeight: 1.7,
            }}
          >
            We offer comprehensive digital solutions that transform your business
            and drive innovation across every touchpoint.
          </motion.p>
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left: 3D Globe */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.0, delay: 0.2 }}
            className="relative"
            style={{ height: '500px' }}
          >
            <ParticleGlobe className="absolute inset-0" particleCount={2000} />
          </motion.div>

          {/* Right: Service cards */}
          <div className="space-y-3">
            {services.map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, x: 40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.1 * i + 0.3 }}
                className={`service-card glass-card cursor-pointer transition-all duration-400 ${
                  active === i ? 'glow-green' : ''
                }`}
                onClick={() => setActive(i)}
                style={{
                  borderColor:
                    active === i
                      ? 'rgba(34,197,94,0.35)'
                      : 'rgba(34,197,94,0.1)',
                }}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="service-card-number">{service.id}</span>
                      <h3
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: '1rem',
                          fontWeight: 700,
                          color: active === i ? 'var(--cream-light)' : 'var(--cream)',
                          letterSpacing: '-0.01em',
                        }}
                      >
                        {service.title}
                      </h3>
                    </div>

                    <AnimatePresence>
                      {active === i && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.4 }}
                        >
                          <p
                            style={{
                              fontFamily: 'var(--font-body)',
                              fontSize: '0.85rem',
                              color: 'rgba(245,234,208,0.55)',
                              lineHeight: 1.7,
                              marginBottom: '1rem',
                            }}
                          >
                            {service.description}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {service.tech.map((t) => (
                              <span
                                key={t}
                                style={{
                                  fontFamily: 'var(--font-body)',
                                  fontSize: '0.7rem',
                                  padding: '0.3rem 0.75rem',
                                  borderRadius: '100px',
                                  border: '1px solid rgba(34,197,94,0.25)',
                                  color: 'var(--green-bright)',
                                  letterSpacing: '0.05em',
                                }}
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Arrow */}
                  <div
                    className="arrow-btn ml-4 flex-shrink-0"
                    style={{
                      background: active === i ? 'var(--green)' : 'transparent',
                      borderColor: active === i ? 'var(--green)' : 'rgba(245,234,208,0.15)',
                    }}
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      style={{
                        transform: active === i ? 'rotate(-45deg)' : 'rotate(0)',
                        transition: 'transform 0.3s',
                      }}
                    >
                      <path
                        d="M2 7h10M8 3l4 4-4 4"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
