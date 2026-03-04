'use client';

import { use } from 'react';
import Image from 'next/image';
import { recipes } from '@/data/recipes';
import StarRating from '@/components/StarRating';
import { notFound } from 'next/navigation';

export default function RecipePage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const recipe = recipes.find((r) => r.id === id);

    if (!recipe) {
        notFound();
    }

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Recipe',
        name: recipe.title,
        image: recipe.image,
        description: recipe.description,
        prepTime: 'PT45M',
        cookTime: 'PT35M',
        recipeYield: `${recipe.servings} servings`,
        recipeCategory: recipe.category,
        recipeCuisine: 'International',
        recipeIngredient: recipe.ingredients,
        recipeInstructions: recipe.steps.map((step) => ({
            '@type': 'HowToStep',
            text: step,
        })),
        aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: recipe.rating,
            reviewCount: recipe.reviews,
        },
    };

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="recipe-detail">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />

            {/* Hero Section */}
            <section className="recipe-hero">
                <Image
                    src={recipe.image}
                    alt={recipe.title}
                    fill
                    priority
                    className="recipe-hero-image"
                />
                <div className="recipe-hero-content container">
                    <div className="recipe-header-info glass">
                        <span className="recipe-category">{recipe.category}</span>
                        <h1>{recipe.title}</h1>
                        <div className="recipe-meta-top">
                            <StarRating initialRating={recipe.rating} reviews={recipe.reviews} />
                            <div className="recipe-actions no-print">
                                <button className="btn btn-secondary btn-sm" onClick={handlePrint}>Print Recipe</button>
                                <button className="btn btn-secondary btn-sm">Save to Pinterest</button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <div className="container recipe-body section-padding">
                <div className="recipe-layout">
                    {/* Main Content */}
                    <div className="recipe-main">
                        <p className="recipe-intro">{recipe.description}</p>

                        <div className="recipe-stats">
                            <div className="stat">
                                <span className="label">Prep Time</span>
                                <span className="value">{recipe.prepTime}</span>
                            </div>
                            <div className="stat">
                                <span className="label">Cook Time</span>
                                <span className="value">{recipe.cookTime}</span>
                            </div>
                            <div className="stat">
                                <span className="label">Servings</span>
                                <span className="value">{recipe.servings}</span>
                            </div>
                            <div className="stat">
                                <span className="label">Difficulty</span>
                                <span className="value">{recipe.difficulty}</span>
                            </div>
                        </div>

                        <div className="recipe-card-wrapper printable">
                            <div className="recipe-card-inner">
                                <div className="recipe-card-header">
                                    <h2>Recipe Details</h2>
                                    <p>Follow these steps for the perfect result every time.</p>
                                </div>

                                <div className="recipe-ingredients">
                                    <h3>Ingredients</h3>
                                    <ul>
                                        {recipe.ingredients.map((ing, i) => (
                                            <li key={i}>{ing}</li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="recipe-steps">
                                    <h3>Instructions</h3>
                                    <ol>
                                        {recipe.steps.map((step, i) => (
                                            <li key={i}>
                                                <span className="step-num">{i + 1}</span>
                                                <p>{step}</p>
                                            </li>
                                        ))}
                                    </ol>
                                </div>

                                {recipe.notes && (
                                    <div className="recipe-notes">
                                        <h3>Chef&apos;s Notes</h3>
                                        <p>{recipe.notes}</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="recipe-comments no-print">
                            <h3>Community Ratings</h3>
                            <div className="rating-cta">
                                <p>Have you tried this recipe? Leave a rating!</p>
                                <StarRating initialRating={0} interactive={true} />
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <aside className="recipe-sidebar no-print">
                        <div className="sidebar-widget">
                            <h3>Share this recipe</h3>
                            <div className="social-grid">
                                <button className="social-btn">FB</button>
                                <button className="social-btn">IG</button>
                                <button className="social-btn">PIN</button>
                                <button className="social-btn">TW</button>
                            </div>
                        </div>

                        <div className="sidebar-widget">
                            <h3>Tags</h3>
                            <div className="tag-cloud">
                                {recipe.tags.map(tag => (
                                    <span key={tag} className="tag">#{tag}</span>
                                ))}
                            </div>
                        </div>
                    </aside>
                </div>
            </div>

            <style jsx>{`
        .recipe-hero {
          position: relative;
          height: 60vh;
          display: flex;
          align-items: flex-end;
          padding-bottom: 4rem;
        }
        .recipe-hero-image {
          object-fit: cover;
          z-index: -1;
        }
        .recipe-header-info {
          padding: 3rem;
          border-radius: var(--radius-md);
          max-width: 800px;
        }
        .recipe-category {
          text-transform: uppercase;
          letter-spacing: 2px;
          font-size: 0.875rem;
          color: var(--accent);
          font-weight: 600;
          display: block;
          margin-bottom: 1rem;
        }
        .recipe-hero h1 {
          font-size: 3.5rem;
          margin-bottom: 1.5rem;
          line-height: 1.2;
        }
        .recipe-meta-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1.5rem;
        }
        .recipe-actions {
          display: flex;
          gap: 1rem;
        }
        .btn-sm {
          padding: 0.5rem 1rem;
          font-size: 0.75rem;
        }

        .recipe-layout {
          display: grid;
          grid-template-columns: 1fr 300px;
          gap: 4rem;
        }
        .recipe-intro {
          font-size: 1.25rem;
          color: var(--muted);
          margin-bottom: 3rem;
          font-style: italic;
        }
        .recipe-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2rem;
          padding: 2rem;
          background: white;
          border-radius: var(--radius-md);
          border: 1px solid var(--border);
          margin-bottom: 4rem;
        }
        .stat {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }
        .stat .label {
          font-size: 0.75rem;
          text-transform: uppercase;
          color: var(--muted);
          letter-spacing: 1px;
        }
        .stat .value {
          font-weight: 600;
          font-size: 1.125rem;
        }

        .recipe-card-wrapper {
          background: white;
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
          padding: 3rem;
          box-shadow: var(--shadow);
        }
        .recipe-card-header {
          margin-bottom: 3rem;
          text-align: center;
          border-bottom: 1px solid var(--border);
          padding-bottom: 2rem;
        }
        .recipe-ingredients h3, .recipe-steps h3, .recipe-notes h3 {
          font-size: 1.5rem;
          margin-bottom: 1.5rem;
          color: var(--accent);
        }
        .recipe-ingredients {
          margin-bottom: 3rem;
        }
        .recipe-ingredients ul {
          list-style: none;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }
        .recipe-ingredients li {
          padding: 0.5rem 0;
          border-bottom: 1px solid #f0f0f0;
        }
        .recipe-steps ol {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }
        .recipe-steps li {
          display: flex;
          gap: 1.5rem;
        }
        .step-num {
          flex-shrink: 0;
          width: 32px;
          height: 32px;
          background: var(--primary);
          color: var(--foreground);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 0.875rem;
        }
        .recipe-notes {
          margin-top: 3rem;
          padding: 2rem;
          background: var(--background);
          border-radius: var(--radius-sm);
          font-size: 0.9375rem;
        }

        .sidebar-widget {
          margin-bottom: 3rem;
          padding: 2rem;
          background: white;
          border-radius: var(--radius-md);
          border: 1px solid var(--border);
        }
        .sidebar-widget h3 {
          font-size: 1.125rem;
          margin-bottom: 1.5rem;
        }
        .social-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0.75rem;
        }
        .social-btn {
          padding: 0.75rem;
          border: 1px solid var(--border);
          background: none;
          border-radius: var(--radius-sm);
          font-size: 0.75rem;
          font-weight: 600;
          cursor: pointer;
        }
        .tag-cloud {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }
        .tag {
          font-size: 0.8125rem;
          color: var(--muted);
          background: var(--background);
          padding: 0.25rem 0.5rem;
          border-radius: 4px;
        }

        .rating-cta {
          margin-top: 1.5rem;
          padding: 2rem;
          background: var(--primary);
          border-radius: var(--radius-md);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
        }

        @media (max-width: 1024px) {
          .recipe-layout {
            grid-template-columns: 1fr;
          }
          .recipe-sidebar {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 2rem;
          }
        }

        @media (max-width: 768px) {
          .recipe-hero h1 {
            font-size: 2.25rem;
          }
          .recipe-stats {
            grid-template-columns: 1fr 1fr;
          }
          .recipe-ingredients ul {
            grid-template-columns: 1fr;
          }
          .recipe-sidebar {
            grid-template-columns: 1fr;
          }
        }

        @media print {
          .recipe-hero {
            height: auto;
            padding: 0;
          }
          .recipe-hero-image {
            position: relative;
            height: 300px;
          }
          .recipe-header-info {
            background: none !important;
            backdrop-filter: none !important;
            padding: 2rem 0;
            border: none;
            color: black;
          }
          .recipe-body {
            padding-top: 0;
          }
          .recipe-card-wrapper {
            box-shadow: none;
            border: none;
            padding: 0;
          }
        }
      `}</style>
        </div>
    );
}
