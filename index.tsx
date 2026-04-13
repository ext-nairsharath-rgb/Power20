import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: LandingPage,
})

const STRIPE_URL = 'https://buy.stripe.com/4gwdSk1jJgSE2f62vK'

function LandingPage() {
  return (
    <div className="bootcamp-root">
      <StickyMobileCTA />
      <HeroSection />
      <StatsBar />
      <PainSection />
      <SolutionSection />
      <SocialProofSection />
      <OfferSection />
      <UrgencySection />
      <Footer />
    </div>
  )
}

/* ─────────────────────────────────────────
   STICKY MOBILE CTA
───────────────────────────────────────── */
function StickyMobileCTA() {
  return (
    <div className="sticky-cta">
      <a href={STRIPE_URL} className="sticky-cta-btn">
        Get Instant Access — $20
      </a>
    </div>
  )
}

/* ─────────────────────────────────────────
   HERO
───────────────────────────────────────── */
function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-noise" />
      <div className="hero-grid-lines" />
      <div className="hero-inner">
        <div className="hero-eyebrow fade-in-up" style={{ animationDelay: '0ms' }}>
          <span className="eyebrow-dot" />
          4-Day Live Bootcamp · Starts Soon
        </div>

        <h1 className="hero-headline fade-in-up" style={{ animationDelay: '80ms' }}>
          Turn Your Knowledge<br />
          <span className="headline-accent">Into Income</span><br />
          in 4 Days
        </h1>

        <p className="hero-sub fade-in-up" style={{ animationDelay: '160ms' }}>
          No audience? No product? Doesn't matter.<br />
          Learn how to build and sell online.
        </p>

        <div className="hero-cta-group fade-in-up" style={{ animationDelay: '240ms' }}>
          <a href={STRIPE_URL} className="cta-primary">
            Get Instant Access for $20
            <span className="cta-arrow">→</span>
          </a>
          <div className="price-stack">
            <span className="price-original">$499</span>
            <span className="price-badge">96% OFF TODAY</span>
          </div>
        </div>

        <div className="hero-trust fade-in-up" style={{ animationDelay: '320ms' }}>
          <span className="trust-item">
            <ShieldIcon />
            30-Day Money-Back Guarantee
          </span>
          <span className="trust-sep">·</span>
          <span className="trust-item">
            <LockIcon />
            Secure Checkout
          </span>
          <span className="trust-sep">·</span>
          <span className="trust-item">
            <FireIcon />
            Only 20 Seats
          </span>
        </div>
      </div>

      <div className="hero-visual fade-in-up" style={{ animationDelay: '200ms' }}>
        <div className="hero-card">
          <div className="hero-card-header">
            <div className="card-dot red" /><div className="card-dot yellow" /><div className="card-dot green" />
          </div>
          <div className="hero-card-body">
            <div className="card-stat-row">
              <div className="card-stat">
                <div className="card-stat-num">240+</div>
                <div className="card-stat-label">Enrolled</div>
              </div>
              <div className="card-stat">
                <div className="card-stat-num">$1.3M+</div>
                <div className="card-stat-label">Generated</div>
              </div>
            </div>
            <div className="card-divider" />
            <div className="card-testimonial">
              <div className="card-avatar">MR</div>
              <div className="card-quote">
                <div className="card-stars">★★★★★</div>
                <div className="card-text">"Made my first $2,400 within 11 days of finishing."</div>
                <div className="card-author">— Marcus R., Day-1 Graduate</div>
              </div>
            </div>
            <div className="card-progress-wrap">
              <div className="card-progress-label">
                <span>Seats Remaining</span>
                <span className="card-progress-count">4 of 20</span>
              </div>
              <div className="card-progress-bar">
                <div className="card-progress-fill" style={{ width: '80%' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   STATS BAR
───────────────────────────────────────── */
function StatsBar() {
  const stats = [
    { num: '240+', label: 'Enrollments' },
    { num: '197+', label: 'Graduates' },
    { num: '148+', label: 'Launches' },
    { num: '$1.3M+', label: 'Revenue Generated' },
  ]
  return (
    <div className="stats-bar">
      {stats.map((s, i) => (
        <div key={i} className="stat-item">
          <div className="stat-num">{s.num}</div>
          <div className="stat-label">{s.label}</div>
        </div>
      ))}
    </div>
  )
}

/* ─────────────────────────────────────────
   PAIN SECTION
───────────────────────────────────────── */
function PainSection() {
  const pains = [
    {
      icon: <BrainIcon />,
      title: 'You\'re overthinking instead of launching',
      desc: 'Another course. Another YouTube rabbit hole. Another day of "almost ready." The gap between thinking and doing is costing you real money.',
    },
    {
      icon: <MazeIcon />,
      title: 'No clear system for making money online',
      desc: 'Everyone\'s shouting a different method. Dropshipping. Affiliate links. NFTs. You\'re spinning out trying to pick the right one.',
    },
    {
      icon: <PlayIcon />,
      title: 'Consuming content without executing',
      desc: 'You\'ve watched 400 hours of "how to make money online" content. You could teach it. But you\'re not making money. Sound familiar?',
    },
  ]

  return (
    <section className="pain-section">
      <div className="section-inner">
        <div className="section-label fade-in-up">The Problem</div>
        <h2 className="section-headline fade-in-up">
          You already know enough.<br />
          <span className="text-muted">You just haven't been shown the right path.</span>
        </h2>
        <div className="pain-grid">
          {pains.map((p, i) => (
            <div key={i} className="pain-card fade-in-up" style={{ animationDelay: `${i * 80}ms` }}>
              <div className="pain-icon">{p.icon}</div>
              <h3 className="pain-title">{p.title}</h3>
              <p className="pain-desc">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   SOLUTION SECTION
───────────────────────────────────────── */
function SolutionSection() {
  const steps = [
    {
      num: '01',
      title: 'Learn from industry experts',
      desc: 'Live sessions with practitioners who have done it — not theorists. Real frameworks, real numbers, real results.',
    },
    {
      num: '02',
      title: 'Build your own digital product',
      desc: 'Leave the bootcamp with something you can sell. Not a half-finished idea — an actual product ready to hit the market.',
    },
    {
      num: '03',
      title: 'Launch with a support system',
      desc: 'A tight cohort of 20 means you get real attention. Not lost in a sea of 10,000 Slack members who never respond.',
    },
    {
      num: '04',
      title: 'Start generating income',
      desc: 'The goal isn\'t to "learn how to make money" — it\'s to make your first dollar online. Then your hundredth. Then your thousandth.',
    },
  ]

  return (
    <section className="solution-section">
      <div className="solution-accent-line" />
      <div className="section-inner">
        <div className="section-label fade-in-up">The Solution</div>
        <h2 className="section-headline fade-in-up">
          4 Days. One System.<br />
          <span className="headline-accent">Your First Sale.</span>
        </h2>
        <div className="solution-steps">
          {steps.map((s, i) => (
            <div key={i} className="solution-step fade-in-up" style={{ animationDelay: `${i * 80}ms` }}>
              <div className="step-num">{s.num}</div>
              <div className="step-content">
                <h3 className="step-title">{s.title}</h3>
                <p className="step-desc">{s.desc}</p>
              </div>
              <div className="step-check">
                <CheckIcon />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   SOCIAL PROOF
───────────────────────────────────────── */
function SocialProofSection() {
  const testimonials = [
    {
      initials: 'TK',
      name: 'Tara K.',
      tag: 'Life Coach → Course Creator',
      quote: 'I\'d been "about to launch" for 14 months. After Day 2 of the bootcamp, I had a sales page live. After Day 4, I had 9 paying customers. This thing is no joke.',
      amount: '$1,340 first week',
    },
    {
      initials: 'DJ',
      name: 'Devon J.',
      tag: 'Fitness Trainer → Online Educator',
      quote: 'I came in with zero online presence. The framework they gave us is the clearest thing I\'ve seen in this space. Launched a $47 guide. Sold 31 copies before the bootcamp even ended.',
      amount: '$1,457 in 4 days',
    },
    {
      initials: 'PR',
      name: 'Priya R.',
      tag: 'HR Manager → Digital Product Seller',
      quote: 'The small cohort size is what got me. I\'ve tried big programs before and felt invisible. Here I got direct feedback on my offer. Completely changed my pricing strategy.',
      amount: '$3,200 first month',
    },
  ]

  return (
    <section className="proof-section">
      <div className="section-inner">
        <div className="section-label fade-in-up">Real Results</div>
        <h2 className="section-headline fade-in-up">
          They came in skeptical.<br />
          <span className="headline-accent">They left with receipts.</span>
        </h2>
        <div className="testimonial-grid">
          {testimonials.map((t, i) => (
            <div key={i} className="testimonial-card fade-in-up" style={{ animationDelay: `${i * 100}ms` }}>
              <div className="testimonial-header">
                <div className="t-avatar">{t.initials}</div>
                <div>
                  <div className="t-name">{t.name}</div>
                  <div className="t-tag">{t.tag}</div>
                </div>
              </div>
              <div className="t-stars">★★★★★</div>
              <p className="t-quote">"{t.quote}"</p>
              <div className="t-amount">{t.amount}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   OFFER SECTION
───────────────────────────────────────── */
function OfferSection() {
  const includes = [
    '4 live bootcamp sessions with expert instructors',
    'Done-with-you digital product creation',
    'Private cohort (max 20 people)',
    'Launch playbook & templates',
    'Post-bootcamp community access',
    '30-day money-back guarantee',
  ]

  return (
    <section className="offer-section">
      <div className="section-inner">
        <div className="offer-card">
          <div className="offer-left">
            <div className="section-label" style={{ color: 'var(--lime)' }}>The Offer</div>
            <h2 className="offer-headline">
              Everything You Need.<br />One Ridiculous Price.
            </h2>
            <ul className="offer-list">
              {includes.map((item, i) => (
                <li key={i} className="offer-list-item">
                  <span className="offer-check"><CheckIcon /></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="offer-right">
            <div className="offer-price-box">
              <div className="offer-original">$499</div>
              <div className="offer-price">$20</div>
              <div className="offer-savings">You save $479 today</div>
              <a href={STRIPE_URL} className="cta-primary cta-full">
                Get Instant Access for $20
                <span className="cta-arrow">→</span>
              </a>
              <div className="offer-guarantee">
                <ShieldIcon />
                <div>
                  <strong>30-Day Money-Back Guarantee</strong>
                  <div className="guarantee-sub">If you don't find value in the first session, we refund you. No questions, no hassle.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   URGENCY SECTION
───────────────────────────────────────── */
function UrgencySection() {
  return (
    <section className="urgency-section">
      <div className="urgency-inner">
        <div className="urgency-badge">
          <span className="urgency-pulse" />
          ONLY 20 SEATS AVAILABLE
        </div>
        <h2 className="urgency-headline">
          Small Batch. Big Results.<br />
          <span className="headline-accent">This Won't Stay at $20.</span>
        </h2>
        <p className="urgency-body">
          We cap enrollment at 20 people intentionally. That's not a marketing trick —
          it's how we ensure every participant gets real feedback, real attention,
          and real results. When those 20 spots fill, the price goes back to $499.
        </p>
        <div className="urgency-seats">
          <div className="seats-visual">
            {Array.from({ length: 20 }).map((_, i) => (
              <div key={i} className={`seat ${i < 16 ? 'seat-taken' : 'seat-open'}`} />
            ))}
          </div>
          <div className="seats-label">16 of 20 seats filled · <strong>4 remaining</strong></div>
        </div>
        <a href={STRIPE_URL} className="cta-primary cta-large">
          Claim Your Seat Now — $20
          <span className="cta-arrow">→</span>
        </a>
        <div className="urgency-trust">
          <span><ShieldIcon /> 30-Day Guarantee</span>
          <span><LockIcon /> Secure Stripe Checkout</span>
          <span><CheckIcon /> Instant Access</span>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   FOOTER
───────────────────────────────────────── */
function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">The Power 20 Bootcamp</div>
        <p className="footer-copy">
          © 2025 The Power 20 Bootcamp. All rights reserved.<br />
          Results shown are not typical. Individual outcomes depend on effort, background, and market conditions.
        </p>
        <div className="footer-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Contact</a>
        </div>
      </div>
    </footer>
  )
}

/* ─────────────────────────────────────────
   ICONS (inline SVG)
───────────────────────────────────────── */
function ShieldIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  )
}
function LockIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  )
}
function FireIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
    </svg>
  )
}
function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}
function BrainIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z" />
      <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96-.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z" />
    </svg>
  )
}
function MazeIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="2" />
      <path d="M7 2v5M7 11v5M17 7v5M17 17v5M2 7h5M7 12h5M12 7h5M2 17h5M12 17h5" />
    </svg>
  )
}
function PlayIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polygon points="10 8 16 12 10 16 10 8" />
    </svg>
  )
}
