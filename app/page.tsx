"use client";

import Link from "next/link";
import { Logo, SystemStatus } from "@/components/shared";
import { DebugBackground } from "@/components/DebugBackground";

const LANGUAGES = [
  "JavaScript",
  "TypeScript",
  "Python",
  "Solidity",
  "Rust",
  "Go",
  "Java",
  "PHP",
  "C++",
  "C#",
  "Ruby",
  "Swift",
  "Kotlin",
  "SQL",
  "React",
  "Next.js",
  "Vue",
  "HTML/CSS",
  "Vyper",
  "Move",
];

const STEPS = [
  {
    num: "01",
    title: "Paste Code",
    desc: "Drop your broken snippet or messy error log directly into our surgical editor interface.",
  },
  {
    num: "02",
    title: "Auto-Diagnose",
    desc: "Our engine identifies the root cause, explains the logic error, and scans for related vulnerabilities.",
  },
  {
    num: "03",
    title: "Apply Fix",
    desc: "Review the precise code correction, compare it with your original, and apply it with one click.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "Kōd cut my debugging time in half. The explanations are actually human-readable, unlike standard compiler errors.",
    name: "Dave Empire",
    role: "Senior Mobile Engineer",
  },
  {
    quote:
      "The Solidity debugger is a lifesaver. It found a reentrancy bug in my smart contract that three other tools missed.",
    name: "Alex ",
    role: "Web3 Vibecoder",
  },
  {
    quote:
      "Clean, surgical, and effective. It's the first tab I open whenever a build fails. Highly recommended for any serious dev.",
    name: "David Chen",
    role: "Fullstack Developer",
  },
];

const COMPARISON = [
  { feature: "AI Debugging Sessions", free: "5 per month", pro: "Unlimited" },
  { feature: "Code Health Scores", free: "No", pro: "Yes (Pro Only)" },
  {
    feature: "Multi-language Support",
    free: "Standard",
    pro: "Enterprise Grade",
  },
  { feature: "Error Message Parse", free: "Yes", pro: "Yes" },
  { feature: "Session History", free: "24 hours", pro: "Lifetime" },
  { feature: "Team Collaboration", free: "No", pro: "Up to 5 seats" },
  { feature: "Export & Share", free: "Standard", pro: "Custom White-label" },
];

export default function LandingPage() {
  return (
    <div
      style={{ background: "#0A0A0F", color: "#E8EAF0", minHeight: "100vh" }}
    >
      {/* ── NAVBAR ── */}
      <nav
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 40px",
          height: 56,
          borderBottom: "1px solid #ffffff0D",
          position: "sticky",
          top: 0,
          zIndex: 50,
          background: "#0A0A0Fdd",
          backdropFilter: "blur(12px)",
        }}
      >
        <Logo />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 24,
            fontSize: 13,
            color: "#6B7280",
            position: "absolute",
            left: 150,
          }}
        >
          <Link
            href="/pricing"
            style={{ color: "#6B7280", textDecoration: "none" }}
          >
            Pricing
          </Link>
          <Link
            href="/docs"
            style={{ color: "#6B7280", textDecoration: "none" }}
          >
            Docs
          </Link>
        </div>
        <div style={{ display: "flex", alignItems: "right", gap: 10 }}>
          <Link
            href="/auth"
            style={{
              color: "#6B7280",
              fontSize: 13,
              textDecoration: "none",
              padding: "7px 14px",
            }}
          >
            Sign in
          </Link>
          <Link
            href="/auth?mode=signup"
            style={{
              background: "#7C3AED",
              color: "#fff",
              padding: "7px 16px",
              borderRadius: 8,
              fontSize: 13,
              fontWeight: 500,
              textDecoration: "none",
            }}
          >
            Start debugging free
          </Link>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section
        style={{
          padding: "80px 40px 60px",
          width: "100%",
          margin: "0 auto",
          position: "relative",
          overflow: "hidden",
          zIndex: 0,
        }}
      >
        <DebugBackground />

        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            position: "relative",
            zIndex: 1,
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 60,
              alignItems: "center",
            }}
          >
            {/* Left */}
            <div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  background: "#7C3AED18",
                  border: "1px solid #7C3AED33",
                  borderRadius: 20,
                  padding: "4px 12px",
                  fontSize: 11,
                  color: "#7C3AED",
                  fontFamily: "JetBrains Mono, monospace",
                  marginBottom: 24,
                }}
              >
                ✦ v1.0 Now Live
              </div>

              <h1
                style={{
                  fontFamily: "JetBrains Mono, monospace",
                  fontSize: 48,
                  fontWeight: 700,
                  lineHeight: 1.1,
                  letterSpacing: "-0.03em",
                  marginBottom: 8,
                }}
              >
                Debug anything.
              </h1>
              <h1
                style={{
                  fontFamily: "JetBrains Mono, monospace",
                  fontSize: 48,
                  fontWeight: 700,
                  lineHeight: 1.1,
                  letterSpacing: "-0.03em",
                  marginBottom: 8,
                }}
              >
                Any language.
              </h1>
              <h1
                style={{
                  fontFamily: "JetBrains Mono, monospace",
                  fontSize: 48,
                  fontWeight: 700,
                  lineHeight: 1.1,
                  letterSpacing: "-0.03em",
                  color: "#7C3AED",
                  fontStyle: "italic",
                  marginBottom: 24,
                }}
              >
                Instantly.
              </h1>

              <p
                style={{
                  fontSize: 15,
                  color: "#6B7280",
                  lineHeight: 1.7,
                  marginBottom: 32,
                  maxWidth: 420,
                }}
              >
                Paste your broken code. Kōd finds the bug, explains it, fixes
                it. Stop wasting hours on stack traces.
              </p>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  marginBottom: 36,
                }}
              >
                <Link
                  href="/debugger"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    background: "#7C3AED",
                    color: "#fff",
                    padding: "12px 24px",
                    borderRadius: 8,
                    fontSize: 14,
                    fontWeight: 500,
                    textDecoration: "none",
                  }}
                >
                  Start debugging free →
                </Link>
                <Link
                  href="#how-it-works"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    background: "transparent",
                    color: "#E8EAF0",
                    padding: "12px 24px",
                    borderRadius: 8,
                    border: "1px solid #ffffff25",
                    fontSize: 14,
                    fontWeight: 500,
                    textDecoration: "none",
                  }}
                >
                  See how it works
                </Link>
              </div>
            </div>

            {/* Right — product preview */}
            <div
              style={{
                background: "#13131A",
                border: "1px solid #ffffff0D",
                borderRadius: 12,
                overflow: "hidden",
                fontFamily: "JetBrains Mono, monospace",
              }}
            >
              {/* Window bar */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "10px 14px",
                  borderBottom: "1px solid #ffffff0D",
                  background: "#1A1A24",
                }}
              >
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    background: "#EF4444",
                  }}
                />
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    background: "#F59E0B",
                  }}
                />
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    background: "#22C55E",
                  }}
                />
                <span style={{ marginLeft: 8, fontSize: 11, color: "#4A5568" }}>
                  debugger_preview.js
                </span>
              </div>

              {/* Table layout */}
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  tableLayout: "fixed",
                }}
              >
                <colgroup>
                  <col style={{ width: "50%" }} />
                  <col style={{ width: "50%" }} />
                </colgroup>
                <tbody>
                  {/* ── CODE ROWS ── */}
                  <tr>
                    {/* Broken code — left */}
                    <td
                      style={{
                        verticalAlign: "top",
                        padding: "16px 16px 10px",
                        borderRight: "1px solid #ffffff0D",
                      }}
                    >
                      {[
                        {
                          num: 1,
                          code: "import { useData } from './api';",
                          highlight: false,
                        },
                        { num: 2, code: "", highlight: false },
                        {
                          num: 3,
                          code: "const res = await api();",
                          highlight: true,
                        },
                        {
                          num: 4,
                          code: "if (!res.ok) throw Error();",
                          highlight: false,
                        },
                      ].map((line) => (
                        <div
                          key={line.num}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            padding: "2px 0 2px 8px",
                            marginLeft: -8,
                            background: line.highlight
                              ? "#EF444418"
                              : "transparent",
                            borderLeft: line.highlight
                              ? "2px solid #EF4444"
                              : "2px solid transparent",
                          }}
                        >
                          <span
                            style={{
                              color: "#3D4252",
                              fontSize: 13,
                              width: 24,
                              flexShrink: 0,
                            }}
                          >
                            {line.num}
                          </span>
                          <span
                            style={{
                              fontSize: 13,
                              fontWeight: 500,
                              color: line.highlight ? "#FDA4AF" : "#9CA3AF",
                              marginLeft: 10,
                              letterSpacing: "-0.01em",
                            }}
                          >
                            {line.code}
                          </span>
                        </div>
                      ))}
                    </td>

                    {/* Fixed code — right */}
                    <td
                      style={{
                        verticalAlign: "top",
                        padding: "16px 16px 10px",
                      }}
                    >
                      {[
                        {
                          num: 1,
                          code: "import { useData } from './api';",
                          keyword: false,
                        },
                        { num: 2, code: "", keyword: false },
                        { num: 3, code: null, keyword: true },
                        {
                          num: 4,
                          code: "  const res = await api();",
                          keyword: false,
                        },
                        { num: 5, code: "  return res;", keyword: false },
                        { num: 6, code: "}", keyword: false },
                      ].map((line) => (
                        <div
                          key={line.num}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            padding: "2px 0",
                          }}
                        >
                          <span
                            style={{
                              color: "#3D4252",
                              fontSize: 13,
                              width: 24,
                              flexShrink: 0,
                            }}
                          >
                            {line.num}
                          </span>
                          <span
                            style={{
                              fontSize: 13,
                              fontWeight: 500,
                              marginLeft: 10,
                              letterSpacing: "-0.01em",
                            }}
                          >
                            {line.keyword ? (
                              <>
                                <span style={{ color: "#7C3AED" }}>async</span>
                                <span style={{ color: "#9CA3AF" }}>
                                  {" "}
                                  function getData() {"{"}
                                </span>
                              </>
                            ) : (
                              <span style={{ color: "#9CA3AF" }}>
                                {line.code}
                              </span>
                            )}
                          </span>
                        </div>
                      ))}
                    </td>
                  </tr>

                  {/* ── LABEL CARDS ROW ── */}
                  <tr>
                    {/* SyntaxError card — left */}
                    <td
                      style={{
                        padding: "0 12px 14px",
                        borderRight: "1px solid #ffffff0D",
                        verticalAlign: "top",
                      }}
                    >
                      <div
                        style={{
                          background: "#1A0F0F",
                          border: "1px solid #EF444430",
                          borderRadius: 8,
                          padding: "12px 14px",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 8,
                            marginBottom: 6,
                          }}
                        >
                          <div
                            style={{
                              width: 18,
                              height: 18,
                              borderRadius: "50%",
                              background: "#EF444420",
                              border: "1px solid #EF444460",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontSize: 10,
                              color: "#EF4444",
                              flexShrink: 0,
                            }}
                          >
                            !
                          </div>
                          <span
                            style={{
                              fontSize: 12,
                              fontWeight: 600,
                              color: "#E8EAF0",
                            }}
                          >
                            SyntaxError
                          </span>
                        </div>
                        <p
                          style={{
                            fontSize: 11,
                            color: "#9CA3AF",
                            lineHeight: 1.6,
                            margin: 0,
                          }}
                        >
                          'await' is only valid in async functions and at the
                          top level of modules.
                        </p>
                      </div>
                    </td>

                    {/* Fixed card — right */}
                    <td
                      style={{
                        padding: "0 12px 14px",
                        verticalAlign: "top",
                      }}
                    >
                      <div
                        style={{
                          background: "#0F1A12",
                          border: "1px solid #22C55E30",
                          borderRadius: 8,
                          padding: "12px 14px",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 8,
                            marginBottom: 6,
                          }}
                        >
                          <div
                            style={{
                              width: 18,
                              height: 18,
                              borderRadius: "50%",
                              background: "#22C55E20",
                              border: "1px solid #22C55E60",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontSize: 10,
                              color: "#22C55E",
                              flexShrink: 0,
                            }}
                          >
                            ✓
                          </div>
                          <span
                            style={{
                              fontSize: 12,
                              fontWeight: 600,
                              color: "#E8EAF0",
                            }}
                          >
                            Fixed
                          </span>
                        </div>
                        <p
                          style={{
                            fontSize: 11,
                            color: "#9CA3AF",
                            lineHeight: 1.6,
                            margin: 0,
                          }}
                        >
                          Wrapped logic in async block to resolve await usage.
                        </p>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section
        id="how-it-works"
        style={{ padding: "60px 40px", borderTop: "1px solid #ffffff0D" }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: "JetBrains Mono, monospace",
              fontSize: 28,
              fontWeight: 600,
              textAlign: "center",
              marginBottom: 8,
            }}
          >
            Three steps to clean code
          </h2>
          <p
            style={{
              textAlign: "center",
              color: "#6B7280",
              marginBottom: 48,
              fontSize: 14,
            }}
          >
            Engineered to move as fast as your brain does. No configuration
            required.
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 20,
            }}
          >
            {STEPS.map((step) => (
              <div
                key={step.num}
                style={{
                  background: "#111118",
                  border: "1px solid #ffffff0D",
                  borderRadius: 12,
                  padding: 24,
                }}
              >
                <div
                  style={{
                    fontFamily: "JetBrains Mono, monospace",
                    fontSize: 11,
                    color: "#7C3AED",
                    marginBottom: 12,
                  }}
                >
                  &gt;_ {step.num}
                </div>
                <h3
                  style={{
                    fontFamily: "JetBrains Mono, monospace",
                    fontSize: 16,
                    fontWeight: 600,
                    marginBottom: 10,
                  }}
                >
                  {step.title}
                </h3>
                <p style={{ fontSize: 13, color: "#6B7280", lineHeight: 1.7 }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── LANGUAGES ── */}
      <section
        style={{ padding: "60px 40px", borderTop: "1px solid #ffffff0D" }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 60,
              alignItems: "center",
            }}
          >
            <div>
              <h2
                style={{
                  fontFamily: "JetBrains Mono, monospace",
                  fontSize: 28,
                  fontWeight: 600,
                  marginBottom: 12,
                }}
              >
                Universal Coverage
              </h2>
              <p
                style={{
                  color: "#6B7280",
                  fontSize: 14,
                  lineHeight: 1.7,
                  marginBottom: 16,
                }}
              >
                From low-level systems to modern web frameworks. We speak your
                stack.
              </p>
              <a
                href="#"
                style={{
                  color: "#7C3AED",
                  fontSize: 13,
                  textDecoration: "none",
                }}
              >
                Request a language →
              </a>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {LANGUAGES.map((lang) => (
                <span
                  key={lang}
                  style={{
                    background: "#111118",
                    border: "1px solid #ffffff18",
                    borderRadius: 6,
                    padding: "5px 10px",
                    fontSize: 12,
                    fontFamily: "JetBrains Mono, monospace",
                    color: "#6B7280",
                  }}
                >
                  {lang}
                </span>
              ))}
              <span
                style={{
                  background: "#7C3AED18",
                  border: "1px solid #7C3AED33",
                  borderRadius: 6,
                  padding: "5px 10px",
                  fontSize: 12,
                  fontFamily: "JetBrains Mono, monospace",
                  color: "#7C3AED",
                }}
              >
                + more
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section
        style={{ padding: "60px 40px", borderTop: "1px solid #ffffff0D" }}
      >
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: "JetBrains Mono, monospace",
              fontSize: 28,
              fontWeight: 600,
              textAlign: "center",
              marginBottom: 8,
            }}
          >
            Professional plans for every dev
          </h2>
          <p
            style={{
              textAlign: "center",
              color: "#6B7280",
              fontSize: 14,
              marginBottom: 40,
            }}
          >
            Free for individual hackers, powerful enough for production teams.
          </p>

          {/* Pricing cards */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 20,
              marginBottom: 40,
            }}
          >
            {/* Monthly */}
            <div
              style={{
                background: "#111118",
                border: "1px solid #ffffff18",
                borderRadius: 12,
                padding: 28,
              }}
            >
              <div style={{ fontSize: 13, color: "#6B7280", marginBottom: 4 }}>
                Monthly
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: 4,
                  marginBottom: 6,
                }}
              >
                <span
                  style={{
                    fontFamily: "JetBrains Mono, monospace",
                    fontSize: 36,
                    fontWeight: 700,
                  }}
                >
                  $3
                </span>
                <span style={{ color: "#6B7280", fontSize: 13 }}>/month</span>
              </div>
              <p style={{ fontSize: 13, color: "#6B7280", marginBottom: 20 }}>
                Perfect for solo developers solving occasional bugs.
              </p>
              {[
                "15 AI Debugging Sessions",
                "All Languages Included",
                "24hr History Buffer",
                "Basic Bug Explanations",
                "Community Support",
              ].map((f) => (
                <div
                  key={f}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    marginBottom: 10,
                    fontSize: 13,
                    color: "#6B7280",
                  }}
                >
                  <span style={{ color: "#22C55E" }}>✓</span> {f}
                </div>
              ))}
              <Link
                href="/auth?mode=signup"
                style={{
                  display: "block",
                  textAlign: "center",
                  marginTop: 20,
                  padding: "10px",
                  border: "1px solid #ffffff25",
                  borderRadius: 8,
                  color: "#E8EAF0",
                  fontSize: 13,
                  textDecoration: "none",
                }}
              >
                Start for Free
              </Link>
            </div>

            {/* Yearly */}
            <div
              style={{
                background: "#111118",
                border: "2px solid #7C3AED",
                borderRadius: 12,
                padding: 28,
                position: "relative",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: -12,
                  right: 20,
                  background: "#7C3AED",
                  color: "#fff",
                  fontSize: 11,
                  fontWeight: 600,
                  padding: "3px 10px",
                  borderRadius: 20,
                  fontFamily: "JetBrains Mono, monospace",
                }}
              >
                BEST VALUE
              </div>
              <div style={{ fontSize: 13, color: "#6B7280", marginBottom: 4 }}>
                Yearly
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: 4,
                  marginBottom: 4,
                }}
              >
                <span
                  style={{
                    fontFamily: "JetBrains Mono, monospace",
                    fontSize: 36,
                    fontWeight: 700,
                  }}
                >
                  $30.60
                </span>
                <span style={{ color: "#6B7280", fontSize: 13 }}>/year</span>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  marginBottom: 6,
                }}
              >
                <span
                  style={{
                    color: "#6B7280",
                    fontSize: 12,
                    textDecoration: "line-through",
                  }}
                >
                  $36/year
                </span>
                <span
                  style={{
                    background: "#22C55E15",
                    color: "#22C55E",
                    fontSize: 11,
                    padding: "2px 6px",
                    borderRadius: 4,
                    fontFamily: "JetBrains Mono, monospace",
                  }}
                >
                  Save 15%
                </span>
              </div>
              <p style={{ fontSize: 13, color: "#6B7280", marginBottom: 20 }}>
                For power users who ship clean code daily.
              </p>
              {[
                "Unlimited Debugging Sessions",
                "Save $5.40 per year",
                "Code Health Scores (Pro Only)",
                "Lifetime History Access",
                "Priority GPU Processing",
                "Custom Theme Support",
              ].map((f) => (
                <div
                  key={f}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    marginBottom: 10,
                    fontSize: 13,
                    color: "#6B7280",
                  }}
                >
                  <span style={{ color: "#22C55E" }}>✓</span> {f}
                </div>
              ))}
              <Link
                href="/auth?mode=signup&plan=yearly"
                style={{
                  display: "block",
                  textAlign: "center",
                  marginTop: 20,
                  padding: "10px",
                  background: "#7C3AED",
                  borderRadius: 8,
                  color: "#fff",
                  fontSize: 13,
                  fontWeight: 500,
                  textDecoration: "none",
                }}
              >
                Get Pro Access
              </Link>
            </div>
          </div>

          {/* Comparison table */}
          <div
            style={{
              background: "#111118",
              border: "1px solid #ffffff0D",
              borderRadius: 12,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "2fr 1fr 1fr",
                padding: "12px 20px",
                borderBottom: "1px solid #ffffff0D",
                fontSize: 11,
                color: "#6B7280",
                fontFamily: "JetBrains Mono, monospace",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              <div>Feature</div>
              <div>Free</div>
              <div style={{ color: "#7C3AED" }}>Pro</div>
            </div>
            {COMPARISON.map((row, i) => (
              <div
                key={i}
                style={{
                  display: "grid",
                  gridTemplateColumns: "2fr 1fr 1fr",
                  padding: "12px 20px",
                  borderBottom:
                    i < COMPARISON.length - 1 ? "1px solid #ffffff0D" : "none",
                  fontSize: 13,
                }}
              >
                <div style={{ color: "#E8EAF0" }}>{row.feature}</div>
                <div style={{ color: "#6B7280" }}>{row.free}</div>
                <div style={{ color: "#22C55E", fontWeight: 500 }}>
                  {row.pro}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section
        style={{ padding: "60px 40px", borderTop: "1px solid #ffffff0D" }}
      >
        <div
          style={{
            maxWidth: 700,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 40,
            textAlign: "center",
          }}
        >
          {[
            { value: "0", label: "GitHub Stars" },
            { value: "0+", label: "Devs Debugging" },
            { value: "99.8%", label: "Accuracy Rate" },
          ].map((stat) => (
            <div key={stat.label}>
              <div
                style={{
                  fontFamily: "JetBrains Mono, monospace",
                  fontSize: 36,
                  fontWeight: 700,
                  color: "#7C3AED",
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontSize: 12,
                  color: "#6B7280",
                  marginTop: 4,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section
        style={{ padding: "60px 40px", borderTop: "1px solid #ffffff0D" }}
      >
        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 20,
          }}
        >
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              style={{
                background: "#111118",
                border: "1px solid #ffffff0D",
                borderRadius: 12,
                padding: 24,
              }}
            >
              <p
                style={{
                  fontSize: 13,
                  color: "#6B7280",
                  lineHeight: 1.7,
                  marginBottom: 20,
                  fontStyle: "italic",
                }}
              >
                "{t.quote}"
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    background: "#7C3AED",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 13,
                    fontWeight: 600,
                    color: "#fff",
                  }}
                >
                  {t.name[0]}
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{t.name}</div>
                  <div style={{ fontSize: 11, color: "#6B7280" }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section
        style={{
          padding: "60px 40px",
          margin: "0 40px 40px",
          background: "#7C3AED18",
          border: "1px solid #7C3AED33",
          borderRadius: 16,
          textAlign: "center",
        }}
      >
        <h2
          style={{
            fontFamily: "JetBrains Mono, monospace",
            fontSize: 28,
            fontWeight: 600,
            marginBottom: 12,
          }}
        >
          Ready to ship clean code?
        </h2>
        <p style={{ color: "#6B7280", fontSize: 14, marginBottom: 28 }}>
          Join 45,000+ developers who debug faster with Kōd. No credit card
          required to start.
        </p>
        <div style={{ display: "flex", justifyContent: "center", gap: 12 }}>
          <Link
            href="/debugger"
            style={{
              background: "#7C3AED",
              color: "#fff",
              padding: "12px 28px",
              borderRadius: 8,
              fontSize: 14,
              fontWeight: 500,
              textDecoration: "none",
            }}
          >
            Start debugging free
          </Link>
          <Link
            href="/contact"
            style={{
              background: "transparent",
              color: "#E8EAF0",
              padding: "12px 28px",
              borderRadius: 8,
              border: "1px solid #ffffff25",
              fontSize: 14,
              fontWeight: 500,
              textDecoration: "none",
            }}
          >
            Contact Sales
          </Link>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer
        style={{
          borderTop: "1px solid #ffffff0D",
          padding: "40px",
          display: "grid",
          gridTemplateColumns: "1.5fr 1fr 1fr 1fr",
          gap: 40,
          maxWidth: 1100,
          margin: "0 auto",
        }}
      >
        <div>
          <Logo />
          <p
            style={{
              fontSize: 12,
              color: "#6B7280",
              marginTop: 12,
              lineHeight: 1.7,
            }}
          >
            The universal code debugger for modern engineering teams. Debug
            anything. Any language. Instantly.
          </p>
          <p style={{ fontSize: 11, color: "#3D4252", marginTop: 8 }}>
            Built by 0xblaize
          </p>
        </div>
        {[
          {
            title: "Product",
            links: ["Debugger", "Pricing", "Docs", "Changelog"],
          },
          { title: "Community", links: ["GitHub", "Twitter/X", "Discord"] },
        ].map((col) => (
          <div key={col.title}>
            <div
              style={{
                fontSize: 11,
                color: "#3D4252",
                fontFamily: "JetBrains Mono, monospace",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                marginBottom: 12,
              }}
            >
              {col.title}
            </div>
            {col.links.map((link) => (
              <div key={link} style={{ marginBottom: 8 }}>
                <a
                  href="#"
                  style={{
                    fontSize: 13,
                    color: "#6B7280",
                    textDecoration: "none",
                  }}
                >
                  {link}
                </a>
              </div>
            ))}
          </div>
        ))}
        <div>
          <div
            style={{
              fontSize: 11,
              color: "#3D4252",
              fontFamily: "JetBrains Mono, monospace",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              marginBottom: 12,
            }}
          >
            Legal
          </div>
          {["Privacy", "Terms", "Security"].map((link) => (
            <div key={link} style={{ marginBottom: 8 }}>
              <a
                href="#"
                style={{
                  fontSize: 13,
                  color: "#6B7280",
                  textDecoration: "none",
                }}
              >
                {link}
              </a>
            </div>
          ))}
        </div>
      </footer>

      <div
        style={{
          borderTop: "1px solid #ffffff0D",
          padding: "16px 40px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: 12,
          color: "#3D4252",
        }}
      >
        <span>© 2026 Kōd Inc.</span>
        <SystemStatus />
      </div>
    </div>
  );
}
