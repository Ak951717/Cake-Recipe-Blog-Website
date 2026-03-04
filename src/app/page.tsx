'use client';

import Image from 'next/image';
import Link from 'next/link';
import { recipes } from '@/data/recipes';
import RecipeCard from '@/components/RecipeCard';

export default function Home() {
  const latestRecipes = recipes.slice(0, 3);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-image-wrapper">
          <Image
            src="/images/hero-cake.png"
            alt="Signature White Velvet Cake"
            fill
            priority
            className="hero-image"
          />
          <div className="hero-overlay"></div>
        </div>

        <div className="container hero-content">
          <span className="hero-subtitle animate-fade-in">Featured Recipe</span>
          <h1 className="hero-title animate-fade-in">The Signature White Velvet Cake</h1>
          <p className="hero-description animate-fade-in">
            A luxurious, multi-tiered masterpiece with delicate Swiss meringue buttercream and edible floral decorations.
          </p>
          <Link href="/recipe/elegant-white-cake" className="btn animate-fade-in">
            View Recipe
          </Link>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories section-padding">
        <div className="container">
          <div className="section-header">
            <h2>Browse by Category</h2>
            <Link href="/recipes" className="view-all">View all recipes →</Link>
          </div>

          <div className="category-grid">
            {['Cakes', 'Cupcakes', 'Tarts', 'Cookies', 'Classic'].map((cat) => (
              <Link href={`/category/${cat.toLowerCase()}`} key={cat} className="category-item">
                <div className="category-dot"></div>
                <span>{cat}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Recipes Grid */}
      <section className="latest-recipes section-padding">
        <div className="container">
          <div className="section-header">
            <h2>Latest from the Studio</h2>
            <p>Our newest creations, tested and perfected for your kitchen.</p>
          </div>

          <div className="recipe-grid">
            {recipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>

          <div className="load-more">
            <button className="btn btn-secondary">Load More Recipes</button>
          </div>
        </div>
      </section>

      <style jsx>{`
        .hero {
          position: relative;
          height: 90vh;
          min-height: 600px;
          display: flex;
          align-items: center;
          overflow: hidden;
        }
        .hero-image-wrapper {
          position: absolute;
          inset: 0;
          z-index: -1;
        }
        .hero-image {
          object-fit: cover;
          filter: brightness(0.85);
        }
        .hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to right, rgba(0,0,0,0.6), transparent);
        }
        .hero-content {
          color: white;
          max-width: 600px;
        }
        .hero-subtitle {
          display: block;
          text-transform: uppercase;
          letter-spacing: 3px;
          font-size: 0.875rem;
          margin-bottom: 1rem;
          color: var(--primary);
        }
        .hero-title {
          font-size: 4.5rem;
          line-height: 1.1;
          margin-bottom: 1.5rem;
        }
        .hero-description {
          font-size: 1.25rem;
          margin-bottom: 2.5rem;
          color: rgba(255, 255, 255, 0.9);
          line-height: 1.4;
        }

        .section-header {
          margin-bottom: 3rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .section-header h2 {
          font-size: 2.5rem;
        }
        .section-header p {
          color: var(--muted);
          font-size: 1.125rem;
        }
        .view-all {
          margin-top: 1rem;
          font-weight: 500;
          color: var(--accent);
        }

        .category-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 1.5rem;
        }
        .category-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 1rem 2rem;
          background: white;
          border-radius: var(--radius-md);
          border: 1px solid var(--border);
          font-weight: 500;
          transition: all 0.3s ease;
        }
        .category-item:hover {
          border-color: var(--primary);
          background: var(--background);
          transform: translateY(-2px);
        }
        .category-dot {
          width: 8px;
          height: 8px;
          background: var(--primary);
          border-radius: 50%;
        }

        .recipe-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 2.5rem;
        }
        .load-more {
          margin-top: 4rem;
          text-align: center;
        }

        @media (max-width: 768px) {
          .hero-title {
            font-size: 3rem;
          }
          .hero-description {
            font-size: 1.125rem;
          }
          .recipe-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}

