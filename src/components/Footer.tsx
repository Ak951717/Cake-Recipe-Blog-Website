'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h2 className="footer-logo">Petals & Flour</h2>
            <p className="footer-tagline">
              Artisan cake recipes for those who believe every occasion deserves a masterpiece.
            </p>
          </div>

          <div className="footer-links">
            <h4>Explore</h4>
            <Link href="/recipes">All Recipes</Link>
            <Link href="/categories/weddings">Wedding Cakes</Link>
            <Link href="/categories/occasions">Special Occasions</Link>
            <Link href="/difficulty/beginner">Beginner Friendly</Link>
          </div>

          <div className="footer-social">
            <h4>Follow Us</h4>
            <div className="social-icons">
              <a href="#" aria-label="Instagram">Instagram</a>
              <a href="#" aria-label="Pinterest">Pinterest</a>
              <a href="#" aria-label="Facebook">Facebook</a>
            </div>
          </div>

          <div className="footer-newsletter">
            <h4>Stay Inspired</h4>
            <p>Get new recipes and baking tips in your inbox.</p>
            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Email address" required />
              <button type="submit" className="btn btn-sm">Join</button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Petals & Flour. All rights reserved.</p>
          <div className="legal-links">
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
          </div>
        </div>
      </div>

      <style jsx>{`
        .footer {
          background: #2d2a26;
          color: #fdfbf7;
          padding: 5rem 0 2rem;
          margin-top: 5rem;
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1.5fr;
          gap: 4rem;
          margin-bottom: 4rem;
        }
        .footer-logo {
          color: #ffffff;
          font-size: 2rem;
          margin-bottom: 1rem;
        }
        .footer-tagline {
          color: #bfaea2;
          max-width: 300px;
        }
        h4 {
          color: #ffffff;
          font-family: var(--font-sans);
          font-size: 0.875rem;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          margin-bottom: 1.5rem;
        }
        .footer-links {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }
        .footer-links a {
          color: #bfaea2;
          font-size: 0.9375rem;
        }
        .footer-links a:hover {
          color: #ffffff;
        }
        .footer-social .social-icons {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }
        .footer-social a {
          color: #bfaea2;
          font-size: 0.9375rem;
        }
        .footer-social a:hover {
          color: #ffffff;
        }
        .newsletter-form {
          display: flex;
          gap: 0.5rem;
          margin-top: 1rem;
        }
        .newsletter-form input {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          padding: 0.75rem 1rem;
          border-radius: var(--radius-sm);
          color: white;
          width: 100%;
          font-family: var(--font-sans);
        }
        .btn-sm {
          padding: 0.75rem 1.5rem;
          font-size: 0.75rem;
        }
        .footer-bottom {
          padding-top: 2rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.8125rem;
          color: #8c8279;
        }
        .legal-links {
          display: flex;
          gap: 2rem;
        }
        .legal-links a:hover {
          color: #ffffff;
        }

        @media (max-width: 1024px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr;
            gap: 3rem;
          }
        }
        @media (max-width: 640px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
          .footer-bottom {
            flex-direction: column;
            gap: 1.5rem;
            text-align: center;
          }
        }
      `}</style>
    </footer>
  );
}
