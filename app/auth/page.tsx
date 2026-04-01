'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Logo, SystemStatus } from '@/components/shared'

type AuthMode = 'signin' | 'signup'

export default function AuthPage() {
  const [mode, setMode] = useState<AuthMode>('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    // Validation
    if (!email || !password) {
      setError('Please fill in all fields.')
      return
    }
    if (mode === 'signup' && password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    setLoading(true)

    try {
      // TODO: connect to NextAuth / your auth API
      // await signIn('credentials', { email, password })
      console.log('Auth:', { mode, email, password })

      // Simulate loading
      await new Promise((r) => setTimeout(r, 1200))

      // Redirect to debugger after login
      window.location.href = '/debugger'
    } catch (err) {
      setError('Authentication failed. Please check your credentials and try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleGitHub = () => {
    // TODO: signIn('github')
    console.log('GitHub OAuth')
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0A0A0F',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 20px',
      position: 'relative',
    }}>

      {/* Background grid effect */}
      <div style={{
        position: 'fixed',
        inset: 0,
        backgroundImage: `
          linear-gradient(#ffffff04 1px, transparent 1px),
          linear-gradient(90deg, #ffffff04 1px, transparent 1px)
        `,
        backgroundSize: '40px 40px',
        pointerEvents: 'none',
        zIndex: 0,
      }} />

      {/* Purple glow */}
      <div style={{
        position: 'fixed',
        top: '20%',
        left: '50%',
        transform: 'translateX(-50%)',
        width: 400,
        height: 400,
        background: '#7C3AED',
        borderRadius: '50%',
        filter: 'blur(120px)',
        opacity: 0.06,
        pointerEvents: 'none',
        zIndex: 0,
      }} />

      {/* Logo */}
      <div style={{ marginBottom: 32, position: 'relative', zIndex: 1 }}>
        <Logo size="lg" />
        <p style={{
          textAlign: 'center',
          fontSize: 13,
          color: '#6B7280',
          marginTop: 8,
          fontFamily: 'JetBrains Mono, monospace',
        }}>
          Universal Debugger & Fix Engine
        </p>
      </div>

      {/* Auth card */}
      <div style={{
        width: '100%',
        maxWidth: 420,
        background: '#111118',
        border: '1px solid #ffffff18',
        borderRadius: 14,
        overflow: 'hidden',
        position: 'relative',
        zIndex: 1,
      }}>

        {/* Mode tabs */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          borderBottom: '1px solid #ffffff0D',
        }}>
          {(['signin', 'signup'] as AuthMode[]).map((m) => (
            <button
              key={m}
              onClick={() => { setMode(m); setError('') }}
              style={{
                padding: '14px',
                background: 'transparent',
                border: 'none',
                borderBottom: mode === m ? '2px solid #7C3AED' : '2px solid transparent',
                color: mode === m ? '#E8EAF0' : '#6B7280',
                fontSize: 13,
                fontWeight: mode === m ? 500 : 400,
                cursor: 'pointer',
                transition: 'all 0.15s',
                fontFamily: 'Inter, sans-serif',
              }}
            >
              {m === 'signin' ? 'Sign In' : 'Create Account'}
            </button>
          ))}
        </div>

        <div style={{ padding: '28px 28px 24px' }}>

          {/* Error message */}
          {error && (
            <div style={{
              background: '#EF444415',
              border: '1px solid #EF444433',
              borderRadius: 8,
              padding: '10px 14px',
              marginBottom: 20,
              display: 'flex',
              alignItems: 'flex-start',
              gap: 10,
            }}>
              <span style={{ color: '#EF4444', fontSize: 14, flexShrink: 0 }}>⊗</span>
              <div>
                <div style={{ color: '#EF4444', fontSize: 13, fontWeight: 500 }}>
                  Authentication failed
                </div>
                <div style={{ color: '#EF444488', fontSize: 12, marginTop: 2 }}>
                  {error}
                </div>
              </div>
              <button
                onClick={() => setError('')}
                style={{
                  marginLeft: 'auto', background: 'none', border: 'none',
                  color: '#EF444488', cursor: 'pointer', fontSize: 14,
                  flexShrink: 0,
                }}
              >
                ×
              </button>
            </div>
          )}

          {/* Heading */}
          <h1 style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 20, fontWeight: 600,
            marginBottom: 6,
          }}>
            {mode === 'signin' ? 'Welcome back' : 'Create your account'}
          </h1>
          <p style={{ fontSize: 13, color: '#6B7280', marginBottom: 24 }}>
            {mode === 'signin'
              ? 'Enter your credentials to access your debug history.'
              : 'Start debugging for free. No credit card required.'}
          </p>

          {/* GitHub OAuth */}
          <button
            onClick={handleGitHub}
            style={{
              width: '100%',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              background: '#16161F',
              border: '1px solid #ffffff18',
              borderRadius: 8,
              padding: '11px 14px',
              color: '#E8EAF0',
              fontSize: 13, fontWeight: 500,
              cursor: 'pointer',
              marginBottom: 10,
              transition: 'border-color 0.15s',
              fontFamily: 'Inter, sans-serif',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              {/* GitHub icon */}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#E8EAF0">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
              </svg>
              Continue with GitHub
            </div>
            <span style={{
              fontSize: 11,
              color: '#3D4252',
              fontFamily: 'JetBrains Mono, monospace',
              background: '#1E1E2A',
              padding: '2px 6px',
              borderRadius: 4,
            }}>
              ⌘ G
            </span>
          </button>

          {/* SSO */}
          <button style={{
            width: '100%',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            background: '#16161F',
            border: '1px solid #ffffff18',
            borderRadius: 8,
            padding: '11px 14px',
            color: '#E8EAF0',
            fontSize: 13, fontWeight: 500,
            cursor: 'pointer',
            marginBottom: 20,
            fontFamily: 'Inter, sans-serif',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#E8EAF0" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
              Continue with SSO
            </div>
            <span style={{
              fontSize: 11,
              color: '#3D4252',
              fontFamily: 'JetBrains Mono, monospace',
              background: '#1E1E2A',
              padding: '2px 6px',
              borderRadius: 4,
            }}>
              ⌘ G
            </span>
          </button>

          {/* Divider */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 12,
            marginBottom: 20,
          }}>
            <div style={{ flex: 1, height: 1, background: '#ffffff0D' }} />
            <span style={{ fontSize: 11, color: '#3D4252', fontFamily: 'JetBrains Mono, monospace' }}>
              OR CONTINUE WITH
            </span>
            <div style={{ flex: 1, height: 1, background: '#ffffff0D' }} />
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit}>
            {/* Email */}
            <div style={{ marginBottom: 16 }}>
              <label style={{
                display: 'block',
                fontSize: 11, fontWeight: 500,
                color: '#6B7280',
                fontFamily: 'JetBrains Mono, monospace',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                marginBottom: 6,
              }}>
                Email Address
              </label>
              <div style={{ position: 'relative' }}>
                <span style={{
                  position: 'absolute', left: 12, top: '50%',
                  transform: 'translateY(-50%)',
                  color: '#3D4252', fontSize: 13,
                }}>
                  ✉
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  style={{
                    width: '100%',
                    background: '#16161F',
                    border: '1px solid #ffffff18',
                    borderRadius: 8,
                    padding: '11px 14px 11px 34px',
                    color: '#E8EAF0',
                    fontSize: 13,
                    fontFamily: 'Inter, sans-serif',
                    outline: 'none',
                    transition: 'border-color 0.15s',
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#7C3AED'}
                  onBlur={(e) => e.target.style.borderColor = '#ffffff18'}
                />
              </div>
            </div>

            {/* Password */}
            <div style={{ marginBottom: mode === 'signup' ? 16 : 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <label style={{
                  fontSize: 11, fontWeight: 500,
                  color: '#6B7280',
                  fontFamily: 'JetBrains Mono, monospace',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}>
                  Password
                </label>
                {mode === 'signin' && (
                  <a href="/auth/forgot" style={{ fontSize: 12, color: '#7C3AED', textDecoration: 'none' }}>
                    Forgot?
                  </a>
                )}
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                style={{
                  width: '100%',
                  background: '#16161F',
                  border: '1px solid #ffffff18',
                  borderRadius: 8,
                  padding: '11px 14px',
                  color: '#E8EAF0',
                  fontSize: 13,
                  fontFamily: 'Inter, sans-serif',
                  outline: 'none',
                  transition: 'border-color 0.15s',
                }}
                onFocus={(e) => e.target.style.borderColor = '#7C3AED'}
                onBlur={(e) => e.target.style.borderColor = '#ffffff18'}
              />
            </div>

            {/* Confirm password — signup only */}
            {mode === 'signup' && (
              <div style={{ marginBottom: 20 }}>
                <label style={{
                  display: 'block',
                  fontSize: 11, fontWeight: 500,
                  color: '#6B7280',
                  fontFamily: 'JetBrains Mono, monospace',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  marginBottom: 6,
                }}>
                  Confirm Password
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  style={{
                    width: '100%',
                    background: '#16161F',
                    border: '1px solid #ffffff18',
                    borderRadius: 8,
                    padding: '11px 14px',
                    color: '#E8EAF0',
                    fontSize: 13,
                    fontFamily: 'Inter, sans-serif',
                    outline: 'none',
                    transition: 'border-color 0.15s',
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#7C3AED'}
                  onBlur={(e) => e.target.style.borderColor = '#ffffff18'}
                />
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                background: loading ? '#5B21B6' : '#7C3AED',
                color: '#fff',
                border: 'none',
                borderRadius: 8,
                padding: '12px',
                fontSize: 14, fontWeight: 500,
                cursor: loading ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                transition: 'background 0.15s',
                fontFamily: 'Inter, sans-serif',
              }}
            >
              {loading ? (
                <>
                  <span style={{
                    width: 14, height: 14,
                    border: '2px solid #ffffff44',
                    borderTop: '2px solid #fff',
                    borderRadius: '50%',
                    display: 'inline-block',
                    animation: 'spin 0.7s linear infinite',
                  }} />
                  {mode === 'signin' ? 'Signing in...' : 'Creating account...'}
                </>
              ) : (
                <>
                  {mode === 'signin' ? 'Sign In' : 'Create Account'} →
                </>
              )}
            </button>
          </form>

          {/* Terms */}
          <p style={{
            textAlign: 'center',
            fontSize: 11,
            color: '#3D4252',
            marginTop: 16,
            lineHeight: 1.6,
          }}>
            By continuing, you agree to our{' '}
            <a href="/terms" style={{ color: '#6B7280', textDecoration: 'none' }}>Terms of Service</a>
            {' '}and{' '}
            <a href="/privacy" style={{ color: '#6B7280', textDecoration: 'none' }}>Privacy Policy</a>.
          </p>
        </div>
      </div>

      {/* Bottom links */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 16,
        marginTop: 24,
        fontSize: 12, color: '#3D4252',
        position: 'relative', zIndex: 1,
      }}>
        <a href="/security" style={{ color: '#3D4252', textDecoration: 'none' }}>Security</a>
        <span>·</span>
        <a href="/changelog" style={{ color: '#3D4252', textDecoration: 'none' }}>Changelog</a>
        <span>·</span>
        <a href="/integrations" style={{ color: '#3D4252', textDecoration: 'none' }}>API</a>
      </div>

      {/* Engine status */}
      <div style={{
        position: 'fixed', bottom: 20, right: 20,
        background: '#111118',
        border: '1px solid #ffffff18',
        borderRadius: 8,
        padding: '6px 12px',
        zIndex: 10,
      }}>
        <SystemStatus />
      </div>

      {/* Spinner keyframe */}
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}
