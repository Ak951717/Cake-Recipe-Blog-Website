'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Recipe } from '@/data/recipes';
import StarRating from './StarRating';

interface RecipeCardProps {
  recipe: Recipe;
}

export default function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <Link href={`/recipe/${recipe.id}`} className="recipe-card-link">
      <article className="recipe-card">
        <div className="image-container">
          <Image
            src={recipe.image}
            alt={recipe.title}
            fill
            className="card-image"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="category-badge">{recipe.category}</div>
        </div>
        <div className="card-content">
          <div className="card-meta">
            <span>{recipe.difficulty}</span>
            <span>•</span>
            <span>{recipe.prepTime}</span>
          </div>
          <h3 className="card-title">{recipe.title}</h3>
          <StarRating initialRating={recipe.rating} reviews={recipe.reviews} />
        </div>
      </article>

      <style jsx>{`
        .recipe-card-link {
          display: block;
          color: inherit;
        }
        .recipe-card {
          background: var(--card-bg);
          border-radius: var(--radius-md);
          overflow: hidden;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          box-shadow: var(--shadow);
          height: 100%;
        }
        .recipe-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.1);
        }
        .image-container {
          position: relative;
          width: 100%;
          aspect-ratio: 4/3;
          overflow: hidden;
        }
        .card-image {
          object-fit: cover;
          transition: transform 0.5s ease;
        }
        .recipe-card:hover .card-image {
          transform: scale(1.05);
        }
        .category-badge {
          position: absolute;
          top: 1rem;
          right: 1rem;
          background: rgba(255, 255, 255, 0.9);
          padding: 0.25rem 0.75rem;
          border-radius: var(--radius-sm);
          font-size: 0.75rem;
          font-weight: 500;
          text-transform: uppercase;
        }
        .card-content {
          padding: 1.5rem;
        }
        .card-meta {
          font-size: 0.75rem;
          color: var(--muted);
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 0.5rem;
          display: flex;
          gap: 0.5rem;
        }
        .card-title {
          font-size: 1.25rem;
          margin-bottom: 0.75rem;
          line-height: 1.3;
        }
      `}</style>
    </Link>
  );
}
