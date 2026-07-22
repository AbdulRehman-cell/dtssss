import React from 'react';
import { Link } from 'react-router-dom';

export default function About() {
  const values = [
    {
      icon: '🕯️',
      title: 'Discretion, always',
      copy: 'Every profile, message, and match is held in strict confidence. What happens within dtssss stays within dtssss — no exceptions, no leaks, no noise.'
    },
    {
      icon: '💫',
      title: 'Intention over volume',
      copy: 'We are not built for endless swiping. Every introduction is curated to matter — quality of connection over quantity of matches.'
    },
    {
      icon: '🛡️',
      title: 'Safety as a foundation',
      copy: 'Verification, moderation, and a zero-tolerance policy toward dishonesty protect the integrity of every introduction made here.'
    },
    {
      icon: '🖋️',
      title: 'Craft in every detail',
      copy: 'From the wording of a first message prompt to the lighting of a profile photo, we obsess over the small things that make connection feel effortless.'
    }
  ];

  const team = [
    { name: 'Isabelle Marchetti', role: 'Founder & Creative Director', photo: 'https://picsum.photos/400/400?random=41' },
    { name: 'Julien Rousseau', role: 'Head of Member Experience', photo: 'https://picsum.photos/400/400?random=42' },
    { name: 'Amara Okafor', role: 'Director of Trust & Safety', photo: 'https://picsum.photos/400/400?random=43' },
    { name: 'Theo Lindqvist', role: 'Lead Engineer', photo: 'https://picsum.photos/400/400?random=44' }
  ];

  const safety = [
    {
      step: '01',
      title: 'Verified identity',
      copy: 'Every member is checked against a live photo and identity document before their profile becomes visible to others.'
    },
    {
      step: '02',
      title: 'Human moderation',
      copy: 'A dedicated trust team reviews reported behavior within hours, not days — and acts decisively when our standards are breached.'
    },
    {
      step: '03',
      title: 'Private by design',
      copy: 'No public feeds, no screenshots of conversations, no data sold. Your presence here is known only to the matches you choose.'
    },
    {
      step: '04',
      title: 'Always in control',
      copy: 'Pause your profile, mute a match, or leave entirely at any time — with immediate effect and no lingering trace.'
    }
  ];

  return (
    <>
      <section className="hero">
        <div className="container">
          <span className="eyebrow">Our story</span>
          <h1>Built for those who want love, <span className="gradient-text italic">not noise</span></h1>
          <p className="hero-subtitle">
            dtssss began as a quiet rebellion against the loud, gamified world of dating apps —
            a place where discretion, intention, and craftsmanship come first.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Where it began</span>
            <h2>An intimate answer to a crowded industry</h2>
            <p>
              In 2019, three friends who had grown tired of superficial swiping decided to build the
              introduction service they wished existed — one that felt like being welcomed into a private
              salon rather than scrolling through a catalogue.
            </p>
          </div>
          <div className="grid grid-3">
            <div className="card">
              <h3>2019 — The idea</h3>
              <p className="muted">
                Founder Isabelle Marchetti, then a hospitality director, began matching friends of friends
                by hand over candlelit dinners. The results were undeniable — and dtssss was born from
                that first guestbook.
              </p>
            </div>
            <div className="card">
              <h3>2021 — Going private</h3>
              <p className="muted">
                We launched by invitation only, capping membership city by city to preserve the intimacy
                of that original dinner-party feeling, even as demand grew far beyond our expectations.
              </p>
            </div>
            <div className="card">
              <h3>Today — A trusted address</h3>
              <p className="muted">
                Now welcoming discerning members across the globe, dtssss remains devoted to the same
                founding promise: fewer, better, more meaningful introductions.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">What we stand for</span>
            <h2>Our <span className="gradient-text italic">values</span></h2>
            <p>The principles that shape every feature we build and every member we welcome.</p>
          </div>
          <div className="grid grid-2">
            {values.map((v) => (
              <div className="feature-card" key={v.title}>
                <div className="feature-icon">{v.icon}</div>
                <h3>{v.title}</h3>
                <p className="muted">{v.copy}</p>
              </div>
            ))}
          </div>
          <div className="stats">
            <div>
              <div className="stat-value">128k+</div>
              <div className="stat-label">Verified members</div>
            </div>
            <div>
              <div className="stat-value">41k</div>
              <div className="stat-label">Lasting connections made</div>
            </div>
            <div>
              <div className="stat-value">96%</div>
              <div className="stat-label">Feel safer here</div>
            </div>
            <div>
              <div className="stat-value">4.9/5</div>
              <div className="stat-label">Average member rating</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">The people behind it</span>
            <h2>Meet the team</h2>
            <p>A small, deliberate group obsessed with the details of how people fall in love.</p>
          </div>
          <div className="grid grid-4">
            {team.map((t) => (
              <div className="card" key={t.name} style={{ textAlign: 'center' }}>
                <img
                  src={t.photo}
                  alt={t.name}
                  style={{ width: '96px', height: '96px', borderRadius: '50%', objectFit: 'cover', marginBottom: '16px' }}
                />
                <h3>{t.name}</h3>
                <span className="small-label">{t.role}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Our commitment</span>
            <h2>Safety, taken <span className="gradient-text italic">seriously</span></h2>
            <p>
              Romance thrives on trust. Here is exactly how we protect it, from your first login to
              your last message.
            </p>
          </div>
          <div className="grid grid-2">
            {safety.map((s) => (
              <div className="step" key={s.step}>
                <div className="step-num">{s.step}</div>
                <h3>{s.title}</h3>
                <p className="muted">{s.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="testimonial-card" style={{ maxWidth: '720px', margin: '0 auto', textAlign: 'center' }}>
            <p style={{ fontFamily: 'Fraunces, serif', fontSize: '1.375rem', fontStyle: 'italic' }}>
              "It felt less like an app and more like being introduced by a friend who truly knew what I
              was looking for."
            </p>
            <span className="small-label">— A member, married two years later</span>
          </div>
          <div className="hero-actions" style={{ justifyContent: 'center', marginTop: '40px' }}>
            <Link to="/browse" className="btn btn-primary">Begin your story</Link>
            <Link to="/" className="btn btn-secondary">Back to home</Link>
          </div>
        </div>
      </section>
    </>
  );
}