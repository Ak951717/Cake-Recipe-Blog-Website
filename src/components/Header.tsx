'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { recipes } from '@/data/recipes';

export default function Header() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchRef = useRef<HTMLDivElement>(null);

  const filteredResults = searchQuery.trim() === ''
    ? []
    : recipes.filter(r =>
      r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.category.toLowerCase().includes(searchQuery.toLowerCase())
    ).slice(0, 5);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false);
        setSearchQuery('');
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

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

        <div className="header-actions" ref={searchRef}>
          {isSearchOpen ? (
            <div className="search-box animate-fade-in">
              <input
                type="text"
                autoFocus
                placeholder="Search recipes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
              {filteredResults.length > 0 && (
                <div className="search-results glass">
                  {filteredResults.map(recipe => (
                    <Link
                      key={recipe.id}
                      href={`/recipe/${recipe.id}`}
                      className="result-item"
                      onClick={() => {
                        setIsSearchOpen(false);
                        setSearchQuery('');
                      }}
                    >
                      <span className="result-title">{recipe.title}</span>
                      <span className="result-cat">{recipe.category}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <button className="search-btn" onClick={() => setIsSearchOpen(true)}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </button>
          )}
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
        
        .header-actions {
          position: relative;
          min-width: 40px;
          display: flex;
          justify-content: flex-end;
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

        .search-box {
          position: absolute;
          right: 0;
          top: 50%;
          transform: translateY(-50%);
          width: 300px;
        }
        .search-input {
          width: 100%;
          padding: 0.75rem 1rem;
          background: white;
          border: 1px solid var(--accent);
          border-radius: var(--radius-lg);
          font-family: var(--font-sans);
          font-size: 0.9375rem;
          box-shadow: var(--shadow);
        }
        .search-results {
          position: absolute;
          top: calc(100% + 10px);
          right: 0;
          width: 100%;
          border-radius: var(--radius-md);
          border: 1px solid var(--border);
          overflow: hidden;
          box-shadow: 0 10px 40px rgba(0,0,0,0.1);
          z-index: 1000;
        }
        .result-item {
          display: flex;
          flex-direction: column;
          padding: 1rem;
          background: white;
          border-bottom: 1px solid #f5f5f5;
          transition: background 0.2s;
        }
        .result-item:last-child {
          border-bottom: none;
        }
        .result-item:hover {
          background: var(--background);
        }
        .result-title {
          font-weight: 600;
          font-size: 0.9375rem;
          color: var(--foreground);
        }
        .result-cat {
          font-size: 0.75rem;
          color: var(--muted);
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        @media (max-width: 768px) {
          .nav {
            display: none;
          }
          .search-box {
            width: 200px;
          }
        }
      `}</style>
    </header>
  );
}

