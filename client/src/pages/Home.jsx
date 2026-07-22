import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function Home() {
  const [profiles, setProfiles] = useState([]);
  const [loadingProfiles, setLoadingProfiles] = useState(true);
  const [profilesError, setProfilesError] = useState('');

  const [testimonials, setTestimonials] = useState([]);
  const [loadingTestimonials, setLoadingTestimonials] = useState(true);
  const [testimonialsError, setTestimonialsError] = useState('');

  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await axios.get('/api/users');
        if (mounted) setProfiles(Array.isArray(res.data) ? res.data.slice(0, 6) : []);
      } catch (err) {
        if (mounted) setProfilesError('We could not load member previews right now.');
      } finally {
        if (mounted) setLoadingProfiles(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await axios.get('/api/testimonials');
        if (mounted) setTestimonials(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        if (mounted) setTestimonialsError('Stories are resting for a moment — please check back soon.');
      } finally {
        if (mounted) setLoadingTestimonials(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    if (!testimonials.length) return;
    const t = setInterval(() => {
      setActiveSlide((s) => (s + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(t);
  }, [testimonials]);

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="container">
          <span className="eyebrow">An invitation, not an app</span>
          <h1>
            Find the love story <span className="gradient-text italic">worth</span> keeping secret
          </h1>
          <p className="hero-subtitle">
            dtssss is a discreet, by-introduction society for people who want more than a swipe —
            curated matches, verified members, and a velvet-roped space for real intimacy to unfold.
          </p>
          <div className="hero-actions">
            <Link to="/browse" className="btn btn-primary">Begin Your Introduction</Link>
            <Link to="/about" className="btn btn-secondary">Discover Our Story</Link>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Why dtssss</span>
            <h2>Built for those who prefer <span className="gradient-text italic">depth</span> over volume</h2>
            <p>Every detail of dtssss is designed to slow things down — so connection can actually take hold.</p>
          </div>
          <div className="grid grid-3">
            <div className="feature-card">
              <div className="feature-icon">✦</div>
              <h3>Verified Membership</h3>
              <p className="muted">Every profile is reviewed by hand before it's ever shown. No bots, no catfish — just real people, quietly vetted.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">♥</div>
              <h3>Curated Introductions</h3>
              <p className="muted">Our matching considers values, chemistry, and lifestyle — not just proximity. Quality over an endless feed.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">◈</div>
              <h3>Absolute Discretion</h3>
              <p className="muted">Private by design. Your presence here is never broadcast, indexed, or shared without your consent.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">☾</div>
              <h3>Concierge Support</h3>
              <p className="muted">A dedicated team is on hand for profile guidance, safety concerns, and thoughtful match suggestions.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">✧</div>
              <h3>Premium Circles</h3>
              <p className="muted">Unlock exclusive events and priority introductions with our Premium tier, reserved for serious members.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⟡</div>
              <h3>Safety First</h3>
              <p className="muted">Reporting, blocking, and a zero-tolerance policy on dishonesty keep the experience as safe as it is elegant.</p>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">The Ritual</span>
            <h2>How an introduction <span className="gradient-text italic">unfolds</span></h2>
            <p>A simple, unhurried path from first impression to first candlelit dinner.</p>
          </div>
          <div className="grid grid-4">
            <div className="step">
              <div className="step-num">01</div>
              <h3>Apply for Entry</h3>
              <p className="muted">Share who you are, your story, and what you're seeking. Every application is read, never auto-approved.</p>
            </div>
            <div className="step">
              <div className="step-num">02</div>
              <h3>Get Verified</h3>
              <p className="muted">Our team confirms your identity so every member you meet is exactly who they say they are.</p>
            </div>
            <div className="step">
              <div className="step-num">03</div>
              <h3>Receive Introductions</h3>
              <p className="muted">Browse curated profiles and receive matches shaped by your preferences, not an algorithm's guesswork.</p>
            </div>
            <div className="step">
              <div className="step-num">04</div>
              <h3>Meet, Privately</h3>
              <p className="muted">Connect, converse, and arrange to meet — on your terms, at your pace, always in confidence.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PROFILES */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">A Glimpse Inside</span>
            <h2>Members currently <span className="gradient-text italic">in circulation</span></h2>
            <p>A small selection of the discerning company you'll keep. Full profiles await behind the introduction.</p>
          </div>

          {loadingProfiles && (
            <div className="grid grid-3">
              {[1, 2, 3].map((i) => (
                <div className="card" key={i}>
                  <p className="muted">Loading member preview…</p>
                </div>
              ))}
            </div>
          )}

          {!loadingProfiles && profilesError && (
            <div className="card" style={{ textAlign: 'center' }}>
              <p className="muted">{profilesError}</p>
            </div>
          )}

          {!loadingProfiles && !profilesError && profiles.length === 0 && (
            <div className="card" style={{ textAlign: 'center' }}>
              <p className="muted">New members are being welcomed as we speak. Check back shortly.</p>
            </div>
          )}

          {!loadingProfiles && !profilesError && profiles.length > 0 && (
            <div className="grid grid-3">
              {profiles.map((p, idx) => (
                <Link to={`/profile/${p._id}`} className="card" key={p._id || idx} style={{ textDecoration: 'none' }}>
                  <img
                    src={p.photoUrl || `https://picsum.photos/800/500?random=${idx + 10}`}
                    alt={p.name || 'Member'}
                    style={{ width: '100%', borderRadius: '14px', marginBottom: '16px', objectFit: 'cover', aspectRatio: '4/3' }}
                  />
                  <h3>{p.name || 'Anonymous Member'}{p.age ? `, ${p.age}` : ''}</h3>
                  <p className="muted">{p.location || 'Location undisclosed'}</p>
                  <p className="muted">{(p.bio || 'A story still being written.').slice(0, 90)}{(p.bio || '').length > 90 ? '…' : ''}</p>
                  <div style={{ marginTop: '12px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {p.isVerified && <span className="badge">Verified</span>}
                    {p.isPremium && <span className="badge">Premium</span>}
                  </div>
                </Link>
              ))}
            </div>
          )}

          <div className="section-head" style={{ marginTop: '48px' }}>
            <Link to="/browse" className="btn btn-primary">See All Members</Link>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">In Numbers</span>
            <h2>A society that <span className="gradient-text italic">speaks</span> for itself</h2>
          </div>
          <div className="stats">
            <div>
              <div className="stat-value">24,600+</div>
              <div className="stat-label">Verified Members</div>
            </div>
            <div>
              <div className="stat-value">8,300+</div>
              <div className="stat-label">Introductions Made</div>
            </div>
            <div>
              <div className="stat-value">1,150+</div>
              <div className="stat-label">Engagements &amp; Beyond</div>
            </div>
            <div>
              <div className="stat-value">96%</div>
              <div className="stat-label">Member Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS CAROUSEL */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Their Words</span>
            <h2>Stories written in <span className="gradient-text italic">candlelight</span></h2>
            <p>A few of the couples who found each other through dtssss.</p>
          </div>

          {loadingTestimonials && (
            <div className="card" style={{ textAlign: 'center' }}>
              <p className="muted">Gathering love stories…</p>
            </div>
          )}

          {!loadingTestimonials && testimonialsError && (
            <div className="card" style={{ textAlign: 'center' }}>
              <p className="muted">{testimonialsError}</p>
            </div>
          )}

          {!loadingTestimonials && !testimonialsError && testimonials.length === 0 && (
            <div className="grid grid-3">
              <div className="testimonial-card">
                <p>&ldquo;We matched on a Tuesday and by Friday I knew. dtssss made room for something real to happen slowly.&rdquo;</p>
                <h3>Amara &amp; Julien</h3>
                <p className="muted">Lisbon, Portugal</p>
              </div>
              <div className="testimonial-card">
                <p>&ldquo;No noise, no games — just thoughtful introductions to people actually looking for the same thing I was.&rdquo;</p>
                <h3>Priya &amp; Dean</h3>
                <p className="muted">Toronto, Canada</p>
              </div>
              <div className="testimonial-card">
                <p>&ldquo;The discretion alone was worth it. But then I met her, and the discretion became the least important part.&rdquo;</p>
                <h3>Sofia &amp; Marco</h3>
                <p className="muted">Florence, Italy</p>
              </div>
            </div>
          )}

          {!loadingTestimonials && !testimonialsError && testimonials.length > 0 && (
            <>
              <div className="grid grid-3">
                {testimonials.slice(0, 3).map((t, idx) => (
                  <div className="testimonial-card" key={t._id || idx}>
                    <p>&ldquo;{(t.story || 'A quiet, wonderful story still unfolding.').slice(0, 220)}&rdquo;</p>
                    <h3>{t.names || 'Two Members'}</h3>
                    <p className="muted">{t.location || 'Somewhere lovely'}{t.rating ? ` · ${'★'.repeat(Math.min(5, Math.max(1, Math.round(t.rating))))}` : ''}</p>
                  </div>
                ))}
              </div>

              <div className="testimonial-card" style={{ marginTop: '32px', textAlign: 'center' }}>
                <p>&ldquo;{(testimonials[activeSlide]?.story || '').slice(0, 260) || 'A quiet, wonderful story still unfolding.'}&rdquo;</p>
                <h3>{testimonials[activeSlide]?.names || 'A dtssss Couple'}</h3>
                <p className="muted">{testimonials[activeSlide]?.location || 'Somewhere lovely'}</p>
                <div style={{ marginTop: '16px', display: 'flex', gap: '8px', justifyContent: 'center' }}>
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveSlide(i)}
                      aria-label={`Show story ${i + 1}`}
                      style={{
                        width: '9px',
                        height: '9px',
                        borderRadius: '50%',
                        border: 'none',
                        cursor: 'pointer',
                        background: i === activeSlide ? 'var(--primary)' : 'var(--border)'
                      }}
                    />
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      {/* PRICING */}
      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Membership</span>
            <h2>Choose your <span className="gradient-text italic">level</span> of intimacy</h2>
            <p>Every tier is vetted equally. Premium simply opens more doors, sooner.</p>
          </div>
          <div className="grid grid-3">
            <div className="card">
              <span className="pill">Essential</span>
              <h3 style={{ marginTop: '16px' }}>Free</h3>
              <p className="muted">Create a verified profile, browse curated members, and receive limited introductions each month.</p>
              <ul style={{ margin: '20px 0', paddingLeft: '18px', color: 'var(--muted)' }}>
                <li>Verified profile listing</li>
                <li>3 introductions monthly</li>
                <li>Standard messaging</li>
              </ul>
              <Link to="/browse" className="btn btn-secondary" style={{ width: '100%' }}>Start Free</Link>
            </div>
            <div className="card" style={{ borderColor: 'var(--primary)' }}>
              <span className="badge">Most Chosen</span>
              <h3 style={{ marginTop: '16px' }}>Premium — $59/mo</h3>
              <p className="muted">Priority curation, unlimited introductions, and access to members-only events across our cities.</p>
              <ul style={{ margin: '20px 0', paddingLeft: '18px', color: 'var(--muted)' }}>
                <li>Unlimited introductions</li>
                <li>Priority profile placement</li>
                <li>Exclusive members-only events</li>
              </ul>
              <Link to="/browse" className="btn btn-primary" style={{ width: '100%' }}>Go Premium</Link>
            </div>
            <div className="card">
              <span className="pill">Private Circle</span>
              <h3 style={{ marginTop: '16px' }}>Concierge — Bespoke</h3>
              <p className="muted">A dedicated matchmaker curates your entire journey, from first look to final introduction.</p>
              <ul style={{ margin: '20px 0', paddingLeft: '18px', color: 'var(--muted)' }}>
                <li>Personal matchmaker</li>
                <li>Hand-selected introductions only</li>
                <li>Discreet, white-glove service</li>
              </ul>
              <Link to="/about" className="btn btn-secondary" style={{ width: '100%' }}>Enquire Privately</Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Questions</span>
            <h2>Before you <span className="gradient-text italic">enter</span></h2>
            <p>The answers our members ask for most.</p>
          </div>
          <div className="grid grid-2">
            <div className="card">
              <h3>Is my information ever public?</h3>
              <p className="muted">Never. Your profile is only visible to verified members you choose to be matched with — nothing is searchable or indexed publicly.</p>
            </div>
            <div className="card">
              <h3>How are members verified?</h3>
              <p className="muted">Our team manually reviews identity documents and photos before any profile becomes visible. It's slower — deliberately.</p>
            </div>
            <div className="card">
              <h3>Can I cancel anytime?</h3>
              <p className="muted">Yes. Memberships can be paused or cancelled whenever you like, with no lingering trace left behind.</p>
            </div>
            <div className="card">
              <h3>What makes dtssss different?</h3>
              <p className="muted">We optimize for depth, not volume. Fewer, better introductions — chosen with intention rather than endless scrolling.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <span className="eyebrow">Your Story Awaits</span>
          <h2>Some connections are worth <span className="gradient-text italic">waiting</span> for</h2>
          <p className="hero-subtitle" style={{ margin: '0 auto 32px' }}>
            Request your introduction to dtssss today — discreetly, deliberately, and entirely on your terms.
          </p>
          <div className="hero-actions" style={{ justifyContent: 'center' }}>
            <Link to="/browse" className="btn btn-primary">Request an Introduction</Link>
            <Link to="/about" className="btn btn-secondary">Learn About Us</Link>
          </div>
        </div>
      </section>
    </>
  );
}