'use client';

import { useState } from 'react';
import { recipes } from '@/data/recipes';
import RecipeCard from '@/components/RecipeCard';

export default function RecipesPage() {
    const [activeCategory, setActiveCategory] = useState('All');
    const categories = ['All', ...Array.from(new Set(recipes.map(r => r.category)))];

    const filteredRecipes = activeCategory === 'All'
        ? recipes
        : recipes.filter(r => r.category === activeCategory);

    return (
        <div className="recipes-page container section-padding">
            <header className="page-header">
                <h1>All Our Recipes</h1>
                <p>Explore our curated collection of artisan cakes, tarts, and sweets.</p>
            </header>

            <div className="filter-bar">
                {categories.map(cat => (
                    <button
                        key={cat}
                        className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
                        onClick={() => setActiveCategory(cat)}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <div className="recipe-grid">
                {filteredRecipes.map((recipe) => (
                    <RecipeCard key={recipe.id} recipe={recipe} />
                ))}
            </div>

            {filteredRecipes.length === 0 && (
                <div className="empty-state">
                    <p>No recipes found in this category. Check back soon!</p>
                </div>
            )}

            <style jsx>{`
        .page-header {
          text-align: center;
          margin-bottom: 4rem;
        }
        .page-header h1 {
          font-size: 3.5rem;
          margin-bottom: 1rem;
        }
        .page-header p {
          color: var(--muted);
          font-size: 1.25rem;
          max-width: 600px;
          margin: 0 auto;
        }

        .filter-bar {
          display: flex;
          justify-content: center;
          gap: 1rem;
          margin-bottom: 4rem;
          flex-wrap: wrap;
        }
        .filter-btn {
          padding: 0.75rem 1.5rem;
          border-radius: var(--radius-lg);
          border: 1px solid var(--border);
          background: white;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
          color: var(--muted);
        }
        .filter-btn.active {
          background: var(--primary);
          border-color: var(--primary);
          color: var(--foreground);
        }
        .filter-btn:hover:not(.active) {
          border-color: var(--accent);
          color: var(--foreground);
        }

        .recipe-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 2.5rem;
        }

        .empty-state {
          text-align: center;
          padding: 5rem 0;
          color: var(--muted);
        }

        @media (max-width: 768px) {
          .page-header h1 {
            font-size: 2.5rem;
          }
          .recipe-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
        </div>
    );
}
