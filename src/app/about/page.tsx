'use client';

import Image from 'next/image';

export default function AboutPage() {
    return (
        <div className="about-page">
            {/* Intro Hero */}
            <section className="about-hero section-padding">
                <div className="container">
                    <span className="subtitle">Our Philosophy</span>
                    <h1>Where Petals Meet Flour</h1>
                    <p className="intro">
                        We believe that baking is an art form, a symphony of delicate flavors and visual elegance that transforms every moment into a celebration.
                    </p>
                </div>
            </section>

            {/* Brand Story */}
            <section className="brand-story section-padding">
                <div className="container story-grid">
                    <div className="story-image">
                        <Image
                            src="/images/hero-cake.png"
                            alt="Artisan Baking at Petals & Flour"
                            width={600}
                            height={800}
                            style={{ objectFit: 'cover', borderRadius: 'var(--radius-md)' }}
                        />
                    </div>
                    <div className="story-content">
                        <h2>The Artisan Way</h2>
                        <p>
                            Founded by a group of passionate bakers and botanical artists, Petals & Flour was born from the desire to create desserts that are as beautiful as they are delicious. Each of our recipes is a labor of love, meticulously tested to ensure foolproof results for your own kitchen studio.
                        </p>
                        <p>
                            Our signature style blends modern minimalist aesthetics with classic European baking techniques. We focus on natural ingredients, subtle sweetness, and the breathtaking beauty of edible florals.
                        </p>
                        <div className="stats-row">
                            <div className="stat-item">
                                <span className="stat-num">10+</span>
                                <span className="stat-label">Years of Mastery</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-num">500k+</span>
                                <span className="stat-label">Happy Home Bakers</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <style jsx>{`
        .about-page {
          background: var(--background);
        }
        .about-hero {
          text-align: center;
          background: white;
          border-bottom: 1px solid var(--border);
        }
        .subtitle {
          text-transform: uppercase;
          letter-spacing: 3px;
          font-size: 0.875rem;
          color: var(--accent);
          font-weight: 600;
          display: block;
          margin-bottom: 1.5rem;
        }
        .about-hero h1 {
          font-size: 4rem;
          margin-bottom: 2rem;
        }
        .intro {
          font-size: 1.5rem;
          color: var(--muted);
          max-width: 800px;
          margin: 0 auto;
          line-height: 1.4;
          font-style: italic;
        }

        .story-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 5rem;
          align-items: center;
        }
        .story-content h2 {
          font-size: 2.5rem;
          margin-bottom: 2rem;
        }
        .story-content p {
          font-size: 1.125rem;
          color: var(--muted);
          margin-bottom: 1.5rem;
          line-height: 1.8;
        }
        .stats-row {
          display: flex;
          gap: 3rem;
          margin-top: 3rem;
          padding-top: 3rem;
          border-top: 1px solid var(--border);
        }
        .stat-num {
          display: block;
          font-family: var(--font-serif);
          font-size: 2.5rem;
          font-weight: 700;
          color: var(--accent);
        }
        .stat-label {
          font-size: 0.875rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: var(--muted);
        }

        @media (max-width: 968px) {
          .story-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
          .about-hero h1 {
            font-size: 3rem;
          }
        }
      `}</style>
        </div>
    );
}
