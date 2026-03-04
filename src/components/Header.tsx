'use client';

import Link from 'next/link';

export default function Header() {
  return (
    <header className="header glass">
      <div className="container header-inner">
        <Link href="/" className="logo">
          Petals & Flour
        </Link>

        <nav className="nav">
          <Link href="/">Home</Link>
          <Link href="/recipes">Recipes</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>

        <div className="header-actions">
          <button className="search-btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </button>
        </div>
      </div>

      <style jsx>{`
        .header {
          position: sticky;
          top: 0;
          z-index: 100;
          height: 80px;
          display: flex;
          align-items: center;
          border-bottom: 1px solid var(--border);
        }
        .header-inner {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
        }
        .logo {
          font-family: var(--font-serif);
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--foreground);
        }
        .nav {
          display: flex;
          gap: 2.5rem;
        }
        .nav a {
          font-size: 0.875rem;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: var(--muted);
        }
        .nav a:hover {
          color: var(--foreground);
        }
        .search-btn {
          background: none;
          border: none;
          cursor: pointer;
          color: var(--muted);
          transition: color 0.2s;
        }
        .search-btn:hover {
          color: var(--foreground);
        }

        @media (max-width: 768px) {
          .nav {
            display: none;
          }
        }
      `}</style>
    </header>
  );
}
