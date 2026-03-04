'use client';

import { useState } from 'react';

interface StarRatingProps {
    initialRating: number;
    reviews?: number;
    interactive?: boolean;
}

export default function StarRating({ initialRating, reviews, interactive = false }: StarRatingProps) {
    const [rating, setRating] = useState(initialRating);
    const [hover, setHover] = useState(0);

    return (
        <div className="star-rating" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ display: 'flex', gap: '2px' }}>
                {[1, 2, 3, 4, 5].map((star) => (
                    <button
                        key={star}
                        type="button"
                        disabled={!interactive}
                        onClick={() => interactive && setRating(star)}
                        onMouseEnter={() => interactive && setHover(star)}
                        onMouseLeave={() => interactive && setHover(0)}
                        style={{
                            background: 'none',
                            border: 'none',
                            padding: 0,
                            cursor: interactive ? 'pointer' : 'default',
                            fontSize: '1.25rem',
                            color: (hover || rating) >= star ? 'var(--accent)' : '#e0ddd5',
                            transition: 'color 0.2s ease',
                        }}
                    >
                        ★
                    </button>
                ))}
            </div>
            {reviews !== undefined && (
                <span style={{ fontSize: '0.875rem', color: 'var(--muted)', marginTop: '2px' }}>
                    ({reviews} reviews)
                </span>
            )}
        </div>
    );
}
