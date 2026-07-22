import React from 'react';
import { Routes, Route, NavLink, Link } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Browse from './pages/Browse.jsx';
import Profile from './pages/Profile.jsx';
import About from './pages/About.jsx';
import Admin from './pages/Admin.jsx';

export default function App() {
  return (
    <>
      <header>
        <div className="container nav-inner">
          <Link to="/" className="brand">dtssss</Link>
          <nav>
            <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>Home</NavLink>
            <NavLink to="/browse" className={({ isActive }) => isActive ? 'active' : ''}>Browse</NavLink>
            <NavLink to="/about" className={({ isActive }) => isActive ? 'active' : ''}>About</NavLink>
            <NavLink to="/admin" className={({ isActive }) => isActive ? 'active' : ''}>Admin</NavLink>
          </nav>
        </div>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/browse" element={<Browse />} />
          <Route path="/profile/:id" element={<Profile />} />
          <Route path="/about" element={<About />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={
            <section className="section">
              <div className="container" style={{ textAlign: 'center' }}>
                <span className="eyebrow">Lost?</span>
                <h1>Page not <span className="gradient-text italic">found</span></h1>
                <p className="hero-subtitle">The page you're looking for has slipped into the shadows.</p>
                <div className="hero-actions">
                  <Link to="/" className="btn btn-primary">Return Home</Link>
                </div>
              </div>
            </section>
          } />
        </Routes>
      </main>

      <footer>
        <div className="container">
          <div className="grid grid-4">
            <div>
              <span className="brand">dtssss</span>
              <p className="muted">Where discretion meets desire. An intimate space for meaningful connection.</p>
            </div>
            <div className="footer-links">
              <span className="small-label">Discover</span>
              <Link to="/">Home</Link>
              <Link to="/browse">Browse</Link>
              <Link to="/about">About</Link>
            </div>
            <div className="footer-links">
              <span className="small-label">Company</span>
              <Link to="/about">Our Story</Link>
              <Link to="/about">Safety</Link>
              <Link to="/admin">Admin</Link>
            </div>
            <div className="footer-links">
              <span className="small-label">Legal</span>
              <a href="#privacy">Privacy Policy</a>
              <a href="#terms">Terms of Service</a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} dtssss. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}