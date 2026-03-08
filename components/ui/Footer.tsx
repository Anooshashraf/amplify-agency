'use client'

import Link from 'next/link'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      className="relative py-12 px-6 md:px-12 lg:px-20"
      style={{
        background: 'var(--dark)',
        borderTop: '1px solid rgba(34,197,94,0.08)',
      }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <svg width="28" height="28" viewBox="0 0 100 100" fill="none">
              <path d="M50 8L85 30L85 70L50 92L15 70L15 30Z" stroke="#22c55e" strokeWidth="3" fill="none" opacity="0.5"/>
              <path d="M35 58L50 30L65 58" stroke="#22c55e" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
              <path d="M38 52L62 52" stroke="#22c55e" strokeWidth="3" strokeLinecap="round" fill="none"/>
            </svg>
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                color: 'var(--cream)',
                fontSize: '1rem',
              }}
            >
              Amplify
            </span>
          </Link>

          {/* Links */}
          <div className="flex items-center gap-8">
            {['Work', 'Services', 'Contact'].map((l) => (
              <Link
                key={l}
                href={l === 'Work' ? '/services' : `/${l.toLowerCase()}`}
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.8rem',
                  color: 'rgba(245,234,208,0.4)',
                  transition: 'color 0.3s',
                }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--cream)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(245,234,208,0.4)')}
              >
                {l}
              </Link>
            ))}
          </div>

          {/* Copyright */}
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.75rem',
              color: 'rgba(245,234,208,0.25)',
              letterSpacing: '0.05em',
            }}
          >
            © {year} Amplify Agency. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
