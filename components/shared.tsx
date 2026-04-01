'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

// ═══════════════════════════════
// LOGO
// ═══════════════════════════════
export function Logo({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const sizes = {
    sm: { icon: 24, text: 14 },
    md: { icon: 28, text: 16 },
    lg: { icon: 36, text: 22 },
  }
  const s = sizes[size]

  return (
    <Link href="/" className="logo" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
      <div style={{
        width: s.icon, height: s.icon,
        background: '#7C3AED',
        borderRadius: 6,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: s.icon * 0.43,
        fontWeight: 700,
        color: '#fff',
        flexShrink: 0,
      }}>
        &gt;_
      </div>
      <span style={{
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: s.text,
        fontWeight: 600,
        color: '#E8EAF0',
        letterSpacing: '-0.02em',
      }}>
        K<span style={{ color: '#7C3AED' }}>ō</span>d
      </span>
    </Link>
  )
}

// ═══════════════════════════════
// SYSTEM STATUS
// ═══════════════════════════════
export function SystemStatus() {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 6,
      fontSize: 11,
      fontFamily: 'JetBrains Mono, monospace',
      color: '#22C55E',
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
    }}>
      <div style={{
        width: 6, height: 6, borderRadius: '50%',
        background: '#22C55E',
        animation: 'pulse 2s infinite',
      }} />
      System Operational
    </div>
  )
}

// ═══════════════════════════════
// TOP NAV (for app pages)
// ═══════════════════════════════
export function TopNav({
  breadcrumb,
  showUpgrade = true,
}: {
  breadcrumb?: string[]
  showUpgrade?: boolean
}) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 24px',
      height: 52,
      borderBottom: '1px solid #ffffff0D',
      background: '#111118',
      position: 'sticky', top: 0, zIndex: 50,
    }}>
      {/* Left */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <Logo />
        {breadcrumb && breadcrumb.map((item, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ color: '#3D4252' }}>/</span>
            <span style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 12,
              color: i === breadcrumb.length - 1 ? '#E8EAF0' : '#6B7280',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            }}>
              {item}
            </span>
          </div>
        ))}
      </div>

      {/* Right */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {showUpgrade && (
          <Link href="/billing" style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            background: '#7C3AED18',
            color: '#7C3AED',
            border: '1px solid #7C3AED33',
            borderRadius: 7,
            padding: '6px 12px',
            fontSize: 13, fontWeight: 500,
            textDecoration: 'none',
            transition: 'all 0.15s',
          }}>
            ✦ Upgrade
          </Link>
        )}
        {/* Avatar */}
        <div style={{
          width: 32, height: 32, borderRadius: '50%',
          background: '#7C3AED',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 13, fontWeight: 600, color: '#fff',
          cursor: 'pointer',
          border: '2px solid #ffffff18',
        }}>
          B
        </div>
      </div>
    </div>
  )
}

// ═══════════════════════════════
// SIDEBAR
// ═══════════════════════════════
const NAV_ITEMS = [
  {
    section: 'WORKSPACE',
    items: [
      { href: '/debugger', label: 'Debugger', icon: '⌥' },
      { href: '/history', label: 'History', icon: '⊙' },
      { href: '/teams', label: 'Teams', icon: '⊕' },
      { href: '/integrations', label: 'Integrations', icon: '⚡' },
      { href: '/usage', label: 'Usage', icon: '◎' },
      { href: '/style-guide', label: 'Style Guide', icon: '⊞' },
    ],
  },
  {
    section: 'SYSTEM',
    items: [
      { href: '/shortcuts', label: 'Shortcuts', icon: '⌘' },
      { href: '/billing', label: 'Billing', icon: '⊟' },
      { href: '/security', label: 'Security', icon: '⊛' },
    ],
  },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div style={{
      background: '#111118',
      borderRight: '1px solid #ffffff0D',
      padding: '20px 12px',
      display: 'flex',
      flexDirection: 'column',
      position: 'sticky',
      top: 52,
      height: 'calc(100vh - 52px)',
      overflowY: 'auto',
    }}>
      {NAV_ITEMS.map((group) => (
        <div key={group.section}>
          <div style={{
            fontSize: 10,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            color: '#3D4252',
            padding: '0 8px',
            margin: '16px 0 6px',
            fontFamily: 'JetBrains Mono, monospace',
          }}>
            {group.section}
          </div>
          {group.items.map((item) => {
            const active = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '8px 10px',
                  borderRadius: 7,
                  color: active ? '#7C3AED' : '#6B7280',
                  background: active ? '#7C3AED18' : 'transparent',
                  border: `1px solid ${active ? '#7C3AED22' : 'transparent'}`,
                  fontSize: 13,
                  textDecoration: 'none',
                  transition: 'all 0.12s',
                  marginBottom: 2,
                }}
              >
                <span style={{ fontSize: 14, opacity: 0.7 }}>{item.icon}</span>
                {item.label}
              </Link>
            )
          })}
        </div>
      ))}

      {/* Sign out */}
      <div style={{ marginTop: 'auto', paddingTop: 16, borderTop: '1px solid #ffffff0D' }}>
        <button style={{
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '8px 10px',
          background: 'transparent', border: 'none',
          color: '#6B7280', fontSize: 13,
          cursor: 'pointer', width: '100%',
          borderRadius: 7,
          transition: 'color 0.12s',
        }}>
          ⊖ Sign Out
          <span style={{ marginLeft: 'auto', fontSize: 11, color: '#3D4252', fontFamily: 'JetBrains Mono, monospace' }}>Q</span>
        </button>
      </div>
    </div>
  )
}

// ═══════════════════════════════
// FOOTER
// ═══════════════════════════════
export function Footer() {
  return (
    <footer style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '14px 24px',
      borderTop: '1px solid #ffffff0D',
      fontSize: 12,
      color: '#6B7280',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        © 2024 Kōd. Built by{' '}
        <a href="https://0xblaize-v36z.vercel.app" target="_blank" rel="noopener noreferrer"
          style={{ color: '#7C3AED', textDecoration: 'none' }}>
          0xblaize
        </a>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <a href="/privacy" style={{ color: '#6B7280', textDecoration: 'none' }}>Privacy</a>
        <a href="/terms" style={{ color: '#6B7280', textDecoration: 'none' }}>Terms</a>
        <a href="#" style={{ color: '#6B7280', textDecoration: 'none' }}>Report Bug</a>
      </div>
      <SystemStatus />
    </footer>
  )
}

// ═══════════════════════════════
// APP LAYOUT WRAPPER
// ═══════════════════════════════
export function AppLayout({
  children,
  breadcrumb,
}: {
  children: React.ReactNode
  breadcrumb?: string[]
}) {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <TopNav breadcrumb={breadcrumb} />
      <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', flex: 1 }}>
        <Sidebar />
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: 'calc(100vh - 52px)' }}>
          <main style={{ flex: 1 }}>
            {children}
          </main>
          <Footer />
        </div>
      </div>
    </div>
  )
}

// ═══════════════════════════════
// BADGE COMPONENT
// ═══════════════════════════════
export function Badge({
  variant = 'muted',
  children,
}: {
  variant?: 'critical' | 'warning' | 'success' | 'info' | 'primary' | 'muted'
  children: React.ReactNode
}) {
  const styles = {
    critical: { bg: '#EF444415', color: '#EF4444', border: '#EF444433' },
    warning: { bg: '#F59E0B15', color: '#F59E0B', border: '#F59E0B33' },
    success: { bg: '#22C55E15', color: '#22C55E', border: '#22C55E33' },
    info: { bg: '#3B82F615', color: '#3B82F6', border: '#3B82F633' },
    primary: { bg: '#7C3AED18', color: '#7C3AED', border: '#7C3AED33' },
    muted: { bg: '#1E1E2A', color: '#6B7280', border: '#ffffff18' },
  }
  const s = styles[variant]

  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 4,
      padding: '3px 8px',
      borderRadius: 20,
      fontSize: 11, fontWeight: 500,
      fontFamily: 'JetBrains Mono, monospace',
      textTransform: 'uppercase',
      letterSpacing: '0.04em',
      background: s.bg,
      color: s.color,
      border: `1px solid ${s.border}`,
    }}>
      {children}
    </span>
  )
}

// ═══════════════════════════════
// COPY BUTTON
// ═══════════════════════════════
export function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = React.useState(false)

  const copy = async () => {
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <button onClick={copy} style={{
      background: 'transparent',
      border: '1px solid #ffffff18',
      borderRadius: 6,
      padding: '4px 8px',
      color: copied ? '#22C55E' : '#6B7280',
      fontSize: 11,
      fontFamily: 'JetBrains Mono, monospace',
      cursor: 'pointer',
      transition: 'all 0.15s',
      display: 'flex', alignItems: 'center', gap: 4,
    }}>
      {copied ? '✓ Copied' : '⊕ Copy'}
    </button>
  )
}

import React from 'react'
