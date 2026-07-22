import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function Browse() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [ageMin, setAgeMin] = useState('');
  const [ageMax, setAgeMax] = useState('');
  const [location, setLocation] = useState('');
  const [interest, setInterest] = useState('');

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    axios.get('/api/users')
      .then((res) => {
        if (!mounted) return;
        setUsers(Array.isArray(res.data) ? res.data : []);
        setError('');
      })
      .catch(() => {
        if (!mounted) return;
        setError('We could not load members right now. Please try again shortly.');
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => { mounted = false; };
  }, []);

  const activeUsers = useMemo(
    () => (users || []).filter((u) => (u?.status || 'active') !== 'removed'),
    [users]
  );

  const filtered = useMemo(() => {
    return activeUsers.filter((u) => {
      const age = Number(u?.age) || 0;
      if (ageMin && age < Number(ageMin)) return false;
      if (ageMax && age > Number(ageMax)) return false;
      if (location.trim() && !(u?.location || '').toLowerCase().includes(location.trim().toLowerCase())) return false;
      if (interest.trim() && !(u?.interests || '').toLowerCase().includes(interest.trim().toLowerCase())) return false;
      return true;
    });
  }, [activeUsers, ageMin, ageMax, location, interest]);

  const clearFilters = () => {
    setAgeMin('');
    setAgeMax('');
    setLocation('');
    setInterest('');
  };

  const hasFilters = ageMin || ageMax || location || interest;

  return (
    <>
      <section className="hero" style={{ paddingBottom: '48px' }}>
        <div className="container">
          <span className="eyebrow">Curated Introductions</span>
          <h1>Browse members <span className="gradient-text italic">worth meeting</span></h1>
          <p className="hero-subtitle">Every profile here has been reviewed by hand. Filter by age, city, and interests to find someone who matches your rhythm.</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="card" style={{ padding: '32px' }}>
            <div className="section-head" style={{ textAlign: 'left', marginBottom: '24px' }}>
              <span className="small-label">Refine your search</span>
              <h3 style={{ marginTop: '8px' }}>Filter potential matches</h3>
            </div>
            <div className="grid grid-4" style={{ alignItems: 'end' }}>
              <div className="form-group">
                <label className="small-label" htmlFor="ageMin">Min Age</label>
                <input
                  id="ageMin"
                  type="number"
                  min="18"
                  max="99"
                  placeholder="18"
                  value={ageMin}
                  onChange={(e) => setAgeMin(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="small-label" htmlFor="ageMax">Max Age</label>
                <input
                  id="ageMax"
                  type="number"
                  min="18"
                  max="99"
                  placeholder="65"
                  value={ageMax}
                  onChange={(e) => setAgeMax(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="small-label" htmlFor="location">Location</label>
                <input
                  id="location"
                  type="text"
                  placeholder="e.g. Paris"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="small-label" htmlFor="interest">Interest</label>
                <input
                  id="interest"
                  type="text"
                  placeholder="e.g. wine, jazz"
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                />
              </div>
            </div>
            {hasFilters && (
              <div style={{ marginTop: '20px' }}>
                <button type="button" className="btn btn-ghost" onClick={clearFilters}>Clear filters</button>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head" style={{ textAlign: 'left' }}>
            <span className="small-label">
              {loading ? 'Searching…' : `${filtered.length} member${filtered.length === 1 ? '' : 's'} found`}
            </span>
            <h2>Your <span className="gradient-text italic">matches</span> await</h2>
          </div>

          {loading && (
            <div className="grid grid-3">
              {[1, 2, 3].map((n) => (
                <div className="card" key={n} style={{ padding: '32px' }}>
                  <p className="muted">Loading profile…</p>
                </div>
              ))}
            </div>
          )}

          {!loading && error && (
            <div className="card" style={{ padding: '40px', textAlign: 'center' }}>
              <p className="muted">{error}</p>
            </div>
          )}

          {!loading && !error && filtered.length === 0 && (
            <div className="card" style={{ padding: '48px', textAlign: 'center' }}>
              <span className="badge">No results</span>
              <h3 style={{ marginTop: '16px' }}>No members match your filters yet</h3>
              <p className="muted">Try widening your age range or clearing your search terms.</p>
            </div>
          )}

          {!loading && !error && filtered.length > 0 && (
            <div className="grid grid-3">
              {filtered.map((u) => (
                <Link to={`/profile/${u._id}`} key={u._id} className="card feature-card" style={{ textDecoration: 'none', overflow: 'hidden' }}>
                  <div style={{
                    margin: '-32px -32px 20px',
                    height: '220px',
                    backgroundImage: `url(${u?.photoUrl || `https://picsum.photos/800/500?random=${(u?._id || '1').toString().slice(-3)}`})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                  }} />
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <h3>{u?.name || 'Member'}{u?.age ? `, ${u.age}` : ''}</h3>
                    {u?.isVerified && <span className="badge">Verified</span>}
                  </div>
                  <p className="muted small-label" style={{ textTransform: 'none', letterSpacing: 0, marginBottom: '12px' }}>
                    {u?.location || 'Location undisclosed'}
                  </p>
                  <p className="muted">{(u?.bio || 'This member prefers an air of mystery for now.').slice(0, 110)}{(u?.bio || '').length > 110 ? '…' : ''}</p>
                  {u?.interests && (
                    <div style={{ marginTop: '16px', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      {u.interests.split(',').slice(0, 3).map((tag, i) => (
                        <span className="tag" key={i}>{tag.trim()}</span>
                      ))}
                    </div>
                  )}
                  {u?.isPremium && <span className="pill" style={{ marginTop: '16px', display: 'inline-block' }}>Premium Member</span>}
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="grid grid-3">
            <div className="feature-card">
              <div className="feature-icon">✓</div>
              <h3>Hand-reviewed profiles</h3>
              <p className="muted">Every member is verified by our team before appearing in your search results, no bots, no catfish.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">◈</div>
              <h3>Precision filters</h3>
              <p className="muted">Search by age, city, and shared interests to surface people you'll genuinely connect with.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">✦</div>
              <h3>Discretion guaranteed</h3>
              <p className="muted">Your searches and interactions remain private. Nothing appears on social media, ever.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}