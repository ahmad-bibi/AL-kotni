import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  size?: number;
}

export default function StarRating({ rating, size = 14 }: StarRatingProps) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={size}
          fill={i <= Math.floor(rating) ? 'var(--golden-wheat)' : i <= rating ? 'var(--golden-wheat)' : 'transparent'}
          stroke={i <= Math.ceil(rating) ? 'var(--golden-wheat)' : 'rgba(44, 24, 16, 0.12)'}
          strokeWidth={1.5}
          style={{
            opacity: i <= rating ? 1 : 0.3,
          }}
        />
      ))}
    </div>
  );
}
