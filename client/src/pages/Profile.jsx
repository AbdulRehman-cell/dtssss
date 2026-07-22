import React, { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

export default function Profile() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [others, setOthers] = useState([]);
  const [liked, setLiked] = useState(false);
  const [connectSent, setConnectSent] = useState(false);
  const [actionMsg, setActionMsg] = useState('');

  const fetchUser = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await axios.get(`/api/users/${id}`);
      setUser(res.data || null);
    } catch (err) {
      setError(
        err?.response?.status === 404
          ? 'This profile could not be found.'
          : 'Something went wrong while loading this profile.'
      );
    } finally {
      setLoading(false);
    }
  }, [id]);

  const fetchOthers = useCallback(async () => {
    try {
      const res = await axios.get('/api/users');
      const list = Array.isArray(res.data) ? res.data : [];
      setOthers(list.filter((u) => u?._id !== id).slice(0, 3));
    } catch {
      setOthers([]);
    }
  }, [id]);

  useEffect(() => {
    fetchUser();
    fetchOthers();
    setLiked(false);
    setConnectSent(false);
    setActionMsg('');
  }, [fetchUser, fetchOthers]);

  const interestsList = (user?.interests || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  const photos = [
    user?.photoUrl || 'https://picsum.photos/800/500?random=101',
    'https://picsum.photos/800/500?random=102',
    'https://picsum.photos/800/500?random=103',
  ];

  const handleLike = () => {
    setLiked(true);
    setActionMsg(`You've sent ${(user?.name || 'them').split(' ')[0]} a spark of interest.`);
  };

  const handleConnect = () => {
    setConnectSent(true);
    setActionMsg(`A private introduction request has been sent to ${(user?.name || 'this member').split(' ')[0]}.`);
  };

  if (loading) {
    return (
      <section className="section">
        <div className="container">
          <span className="eyebrow">Loading</span>
          <h1>Unveiling this <span className="gradient-text italic">profile</span>…</h1>
          <p className="hero-subtitle">Please wait while we gather their story.</p>
        </div>
      </section>
    );
  }

  if (error || !user) {
    return (
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <span className="eyebrow">Notice</span>
          <h1>Profile <span className="gradient-text italic">unavailable</span></h1>
          <p className="hero-subtitle">{error || 'We could not find this member.'}</p>
          <div className="hero-actions">
            <button className="btn btn-primary" onClick={() => navigate('/browse')}>
              Back to Browse
            </button>
          </div>
        </div>
      </section>
    );
  }

  const age = Number.isFinite(user.age) ? user.age : null;

  return (
    <>
      <section className="hero" style={{ paddingBottom: '48px' }}>
        <div className="container">
          <span className="eyebrow">Member Profile</span>
          <h1>
            {(user.name || 'A Mysterious Member')}{age ? `, ${age}` : ''}
            {user.isVerified ? (
              <>
                {' '}
                <span className="gradient-text italic">verified</span>
              </>
            ) : null}
          </h1>
          <p className="hero-subtitle">
            {(user.location ? `${user.location} · ` : '') +
              (user.gender ? `${user.gender} · ` : '') +
              'Seeking a connection worth discovering.'}
          </p>
          <div className="hero-actions">
            <button
              className="btn btn-primary"
              onClick={handleLike}
              disabled={liked}
            >
              {liked ? '♥ Liked' : '♡ Send a Like'}
            </button>
            <button
              className="btn btn-secondary"
              onClick={handleConnect}
              disabled={connectSent}
            >
              {connectSent ? 'Request Sent' : 'Request Introduction'}
            </button>
          </div>
          {actionMsg ? (
            <p className="muted" style={{ marginTop: '16px' }}>{actionMsg}</p>
          ) : null}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Gallery</span>
            <h2>A closer <span className="gradient-text italic">look</span></h2>
          </div>
          <div className="grid grid-3">
            {photos.map((src, i) => (
              <div className="card" key={i} style={{ padding: 0, overflow: 'hidden' }}>
                <img
                  src={src}
                  alt={`${user.name || 'Member'} photo ${i + 1}`}
                  style={{ width: '100%', height: '260px', objectFit: 'cover', display: 'block' }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="container">
          <div className="grid grid-2">
            <div className="card">
              <span className="small-label">Their Story</span>
              <h3 style={{ marginTop: '12px' }}>In their own words</h3>
              <p className="muted" style={{ marginTop: '16px' }}>
                {user.bio ||
                  'This member prefers to let their presence speak — a quiet elegance, waiting for the right conversation to unfold.'}
              </p>
              <div style={{ marginTop: '24px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {user.isPremium ? <span className="badge">Premium Member</span> : null}
                {user.isVerified ? <span className="badge">Identity Verified</span> : null}
                <span className="badge">{user.status || 'Active'}</span>
              </div>
            </div>

            <div className="card">
              <span className="small-label">Passions & Interests</span>
              <h3 style={{ marginTop: '12px' }}>What moves them</h3>
              <div style={{ marginTop: '20px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {interestsList.length > 0 ? (
                  interestsList.map((interest, i) => (
                    <span className="pill" key={i}>{interest}</span>
                  ))
                ) : (
                  <p className="muted">No interests listed yet — some mysteries are best discovered in person.</p>
                )}
              </div>
              <div className="stats" style={{ marginTop: '32px' }}>
                <div>
                  <div className="stat-value">{age ?? '—'}</div>
                  <div className="stat-label">Years</div>
                </div>
                <div>
                  <div className="stat-value">{(user.location || '—').split(',')[0]}</div>
                  <div className="stat-label">Based In</div>
                </div>
                <div>
                  <div className="stat-value">{interestsList.length}</div>
                  <div className="stat-label">Interests</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Discreet & Secure</span>
            <h2>Every introduction is <span className="gradient-text italic">protected</span></h2>
            <p className="hero-subtitle">
              Messages, likes, and introductions on this profile are private by default — visible only to the two of you until you choose otherwise.
            </p>
          </div>
          <div className="grid grid-3">
            <div className="feature-card">
              <div className="feature-icon">✓</div>
              <h3>Verified Identity</h3>
              <p className="muted">
                {user.isVerified
                  ? 'This member has completed our identity verification process.'
                  : 'Verification pending — proceed with your usual good judgment.'}
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">✦</div>
              <h3>Curated Matching</h3>
              <p className="muted">Our concierge algorithm surfaced this profile based on shared values and compatibility signals.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚘</div>
              <h3>Private by Design</h3>
              <p className="muted">Nothing you send here is public. Every like and message stays between you and them.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">You May Also Like</span>
            <h2>More profiles worth <span className="gradient-text italic">exploring</span></h2>
          </div>
          {others.length > 0 ? (
            <div className="grid grid-3">
              {others.map((o) => (
                <Link to={`/profile/${o?._id}`} key={o?._id} className="card" style={{ textDecoration: 'none' }}>
                  <img
                    src={o?.photoUrl || `https://picsum.photos/800/500?random=${Math.floor(Math.random() * 200)}`}
                    alt={o?.name || 'Member'}
                    style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '14px', marginBottom: '16px' }}
                  />
                  <h3>{o?.name || 'A Member'}{Number.isFinite(o?.age) ? `, ${o.age}` : ''}</h3>
                  <p className="muted">{(o?.location || 'Location undisclosed')}</p>
                </Link>
              ))}
            </div>
          ) : (
            <p className="muted" style={{ textAlign: 'center' }}>No other members to show right now — check back soon.</p>
          )}
          <div className="hero-actions" style={{ justifyContent: 'center', marginTop: '40px' }}>
            <Link to="/browse" className="btn btn-secondary">Browse All Members</Link>
          </div>
        </div>
      </section>
    </>
  );
}