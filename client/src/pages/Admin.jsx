import React, { useEffect, useState, useMemo } from 'react';
import axios from 'axios';

export default function Admin() {
  const [users, setUsers] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [loadingTestimonials, setLoadingTestimonials] = useState(true);
  const [errorUsers, setErrorUsers] = useState('');
  const [errorTestimonials, setErrorTestimonials] = useState('');
  const [actionMsg, setActionMsg] = useState('');
  const [tab, setTab] = useState('users');
  const [userFilter, setUserFilter] = useState('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchUsers();
    fetchTestimonials();
  }, []);

  async function fetchUsers() {
    setLoadingUsers(true);
    setErrorUsers('');
    try {
      const res = await axios.get('/api/users');
      setUsers(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      setErrorUsers('Failed to load users. Please retry.');
    } finally {
      setLoadingUsers(false);
    }
  }

  async function fetchTestimonials() {
    setLoadingTestimonials(true);
    setErrorTestimonials('');
    try {
      const res = await axios.get('/api/testimonials');
      setTestimonials(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      setErrorTestimonials('Failed to load testimonials. Please retry.');
    } finally {
      setLoadingTestimonials(false);
    }
  }

  function flash(msg) {
    setActionMsg(msg);
    setTimeout(() => setActionMsg(''), 2800);
  }

  async function toggleVerify(user) {
    try {
      const res = await axios.put(`/api/users/${user._id}`, { isVerified: !user.isVerified });
      setUsers((prev) => prev.map((u) => (u._id === user._id ? res.data : u)));
      flash(`${user.name || 'Member'} ${!user.isVerified ? 'verified' : 'unverified'}.`);
    } catch (err) {
      flash('Could not update verification status.');
    }
  }

  async function togglePremium(user) {
    try {
      const res = await axios.put(`/api/users/${user._id}`, { isPremium: !user.isPremium });
      setUsers((prev) => prev.map((u) => (u._id === user._id ? res.data : u)));
      flash(`${user.name || 'Member'} premium ${!user.isPremium ? 'granted' : 'revoked'}.`);
    } catch (err) {
      flash('Could not update premium status.');
    }
  }

  async function toggleSuspend(user) {
    const nextStatus = user.status === 'suspended' ? 'active' : 'suspended';
    try {
      const res = await axios.put(`/api/users/${user._id}`, { status: nextStatus });
      setUsers((prev) => prev.map((u) => (u._id === user._id ? res.data : u)));
      flash(`${user.name || 'Member'} ${nextStatus === 'suspended' ? 'suspended' : 'reinstated'}.`);
    } catch (err) {
      flash('Could not update account status.');
    }
  }

  async function removeUser(user) {
    if (!window.confirm(`Permanently remove ${user.name || 'this member'}?`)) return;
    try {
      await axios.delete(`/api/users/${user._id}`);
      setUsers((prev) => prev.filter((u) => u._id !== user._id));
      flash(`${user.name || 'Member'} removed.`);
    } catch (err) {
      flash('Could not remove member.');
    }
  }

  async function toggleFeatured(t) {
    try {
      const res = await axios.put(`/api/testimonials/${t._id}`, { featured: !t.featured });
      setTestimonials((prev) => prev.map((x) => (x._id === t._id ? res.data : x)));
      flash(`Story ${!t.featured ? 'featured' : 'unfeatured'}.`);
    } catch (err) {
      flash('Could not update testimonial.');
    }
  }

  async function removeTestimonial(t) {
    if (!window.confirm(`Delete the story from ${t.names || 'this couple'}?`)) return;
    try {
      await axios.delete(`/api/testimonials/${t._id}`);
      setTestimonials((prev) => prev.filter((x) => x._id !== t._id));
      flash('Testimonial removed.');
    } catch (err) {
      flash('Could not remove testimonial.');
    }
  }

  const filteredUsers = useMemo(() => {
    let list = users;
    if (userFilter === 'verified') list = list.filter((u) => u.isVerified);
    if (userFilter === 'unverified') list = list.filter((u) => !u.isVerified);
    if (userFilter === 'premium') list = list.filter((u) => u.isPremium);
    if (userFilter === 'suspended') list = list.filter((u) => u.status === 'suspended');
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (u) =>
          (u.name || '').toLowerCase().includes(q) ||
          (u.email || '').toLowerCase().includes(q) ||
          (u.location || '').toLowerCase().includes(q)
      );
    }
    return list;
  }, [users, userFilter, search]);

  const stats = useMemo(() => {
    const total = users.length;
    const verified = users.filter((u) => u.isVerified).length;
    const premium = users.filter((u) => u.isPremium).length;
    const suspended = users.filter((u) => u.status === 'suspended').length;
    return { total, verified, premium, suspended };
  }, [users]);

  return (
    <div className="admin-mode">
      <section className="section admin-hero">
        <div className="container">
          <span className="eyebrow">Backstage / Control Room</span>
          <h1>Admin <span className="gradient-text">Console</span></h1>
          <p className="hero-subtitle admin-subtitle">
            Manage members and curated love stories. This panel is intentionally unlisted — visible only at /admin.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid grid-4 admin-stats">
            <div className="card stat-card">
              <div className="stat-value">{stats.total}</div>
              <div className="stat-label">TOTAL_MEMBERS</div>
            </div>
            <div className="card stat-card">
              <div className="stat-value">{stats.verified}</div>
              <div className="stat-label">VERIFIED_PROFILES</div>
            </div>
            <div className="card stat-card">
              <div className="stat-value">{stats.premium}</div>
              <div className="stat-label">PREMIUM_ACCOUNTS</div>
            </div>
            <div className="card stat-card">
              <div className="stat-value">{stats.suspended}</div>
              <div className="stat-label">SUSPENDED_ACCOUNTS</div>
            </div>
          </div>
        </div>
      </section>

      {actionMsg ? (
        <section className="section admin-flash-section">
          <div className="container">
            <div className="badge admin-flash">{actionMsg}</div>
          </div>
        </section>
      ) : null}

      <section className="section">
        <div className="container">
          <div className="admin-tabs">
            <button
              className={`btn ${tab === 'users' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setTab('users')}
            >
              Members ({users.length})
            </button>
            <button
              className={`btn ${tab === 'testimonials' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setTab('testimonials')}
            >
              Testimonials ({testimonials.length})
            </button>
          </div>

          {tab === 'users' ? (
            <>
              <div className="section-head admin-toolbar">
                <div className="admin-filters">
                  <span className="small-label">FILTER_BY</span>
                  <select
                    className="admin-select"
                    value={userFilter}
                    onChange={(e) => setUserFilter(e.target.value)}
                  >
                    <option value="all">All members</option>
                    <option value="verified">Verified</option>
                    <option value="unverified">Unverified</option>
                    <option value="premium">Premium</option>
                    <option value="suspended">Suspended</option>
                  </select>
                  <input
                    type="text"
                    className="admin-input"
                    placeholder="Search name, email, location..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
                <button className="btn btn-secondary" onClick={fetchUsers}>Refresh</button>
              </div>

              {loadingUsers ? (
                <div className="card admin-state-card">
                  <p className="muted">Loading member records…</p>
                </div>
              ) : errorUsers ? (
                <div className="card admin-state-card">
                  <p>{errorUsers}</p>
                  <button className="btn btn-secondary" onClick={fetchUsers}>Try again</button>
                </div>
              ) : filteredUsers.length === 0 ? (
                <div className="card admin-state-card">
                  <p className="muted">No members match this filter.</p>
                </div>
              ) : (
                <div className="admin-table-wrap card">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>MEMBER</th>
                        <th>EMAIL</th>
                        <th>AGE</th>
                        <th>LOCATION</th>
                        <th>STATUS</th>
                        <th>FLAGS</th>
                        <th>ACTIONS</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredUsers.map((u) => (
                        <tr key={u._id}>
                          <td>
                            <div className="admin-member-cell">
                              <img
                                src={u.photoUrl || 'https://picsum.photos/800/500?random=1'}
                                alt={u.name || 'Member'}
                                className="admin-avatar"
                              />
                              <span>{u.name || 'Unnamed'}</span>
                            </div>
                          </td>
                          <td className="mono-cell">{u.email || '—'}</td>
                          <td className="mono-cell">{u.age ?? '—'}</td>
                          <td className="mono-cell">{u.location || '—'}</td>
                          <td>
                            <span className={`badge admin-status-${u.status === 'suspended' ? 'bad' : 'ok'}`}>
                              {(u.status || 'active').toUpperCase()}
                            </span>
                          </td>
                          <td>
                            <div className="admin-flags">
                              {u.isVerified ? <span className="tag">Verified</span> : null}
                              {u.isPremium ? <span className="tag">Premium</span> : null}
                              {!u.isVerified && !u.isPremium ? <span className="mono-cell">—</span> : null}
                            </div>
                          </td>
                          <td>
                            <div className="admin-actions">
                              <button className="btn btn-secondary btn-sm" onClick={() => toggleVerify(u)}>
                                {u.isVerified ? 'Unverify' : 'Verify'}
                              </button>
                              <button className="btn btn-secondary btn-sm" onClick={() => togglePremium(u)}>
                                {u.isPremium ? 'Revoke Premium' : 'Grant Premium'}
                              </button>
                              <button className="btn btn-secondary btn-sm" onClick={() => toggleSuspend(u)}>
                                {u.status === 'suspended' ? 'Reinstate' : 'Suspend'}
                              </button>
                              <button className="btn btn-primary btn-sm admin-danger" onClick={() => removeUser(u)}>
                                Remove
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </>
          ) : (
            <>
              <div className="section-head admin-toolbar">
                <span className="small-label">CURATED_LOVE_STORIES</span>
                <button className="btn btn-secondary" onClick={fetchTestimonials}>Refresh</button>
              </div>

              {loadingTestimonials ? (
                <div className="card admin-state-card">
                  <p className="muted">Loading testimonials…</p>
                </div>
              ) : errorTestimonials ? (
                <div className="card admin-state-card">
                  <p>{errorTestimonials}</p>
                  <button className="btn btn-secondary" onClick={fetchTestimonials}>Try again</button>
                </div>
              ) : testimonials.length === 0 ? (
                <div className="card admin-state-card">
                  <p className="muted">No testimonials submitted yet.</p>
                </div>
              ) : (
                <div className="grid grid-3">
                  {testimonials.map((t) => (
                    <div className="testimonial-card admin-testimonial-card" key={t._id}>
                      <div className="admin-member-cell">
                        <img
                          src={t.photoUrl || 'https://picsum.photos/800/500?random=2'}
                          alt={t.names || 'Couple'}
                          className="admin-avatar"
                        />
                        <div>
                          <h3>{t.names || 'Unnamed couple'}</h3>
                          <span className="small-label">{t.location || 'Location unknown'}</span>
                        </div>
                      </div>
                      <p className="muted admin-story-text">
                        "{(t.story || 'No story provided.').slice(0, 180)}
                        {(t.story || '').length > 180 ? '…' : ''}"
                      </p>
                      <div className="admin-flags">
                        <span className="tag">Rating: {t.rating ?? '—'}/5</span>
                        {t.featured ? <span className="tag">Featured</span> : null}
                      </div>
                      <div className="admin-actions">
                        <button className="btn btn-secondary btn-sm" onClick={() => toggleFeatured(t)}>
                          {t.featured ? 'Unfeature' : 'Feature'}
                        </button>
                        <button
                          className="btn btn-primary btn-sm admin-danger"
                          onClick={() => removeTestimonial(t)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      <section className="section admin-footer-note">
        <div className="container">
          <div className="card admin-note-card">
            <h3>Access discretion</h3>
            <p className="muted">
              This console is unlinked from public navigation by design. Treat credentials and this URL as
              confidential — anyone with access can verify, suspend, or permanently remove member accounts and
              published stories.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}