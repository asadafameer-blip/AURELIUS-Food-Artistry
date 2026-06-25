import React from 'react';
import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number;
}

export default function StarRating({ rating }: StarRatingProps) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  
  return (
    <div className="flex items-center gap-1 text-gold-500" id={`star-rating-${rating.toFixed(1)}`}>
      {Array.from({ length: 5 }).map((_, i) => {
        const isFilled = i < fullStars || (i === fullStars && hasHalfStar);
        return (
          <Star
            key={i}
            id={`star-icon-${i}`}
            size={16}
            className={isFilled ? 'fill-gold-500 stroke-gold-500' : 'stroke-charcoal-700'}
          />
        );
      })}
      <span className="text-xs text-gold-300 ml-1 font-mono font-medium">({rating.toFixed(1)})</span>
    </div>
  );
}
