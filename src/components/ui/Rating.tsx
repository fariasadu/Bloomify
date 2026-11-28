import { Star } from 'lucide-react';

export interface RatingProps {
  value: number;
  count?: number;
  size?: 'sm' | 'md';
}

export function Rating({ value, count, size = 'sm' }: RatingProps) {
  const starSize = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4';
  const filledStars = Math.round(value);

  return (
    <div
      className="inline-flex items-center gap-1.5"
      aria-label={`Rated ${value.toFixed(1)} out of 5${
        count !== undefined ? ` from ${count} reviews` : ''
      }`}
    >
      <div className="flex items-center gap-0.5 text-primary">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star
            key={index}
            className={`${starSize} ${
              index < filledStars ? 'fill-primary text-primary' : 'text-outline-variant'
            }`}
          />
        ))}
      </div>
      <span className="text-xs font-medium text-charcoal tabular-nums">
        {value.toFixed(1)}
      </span>
      {count !== undefined && (
        <span className="text-xs text-on-surface-variant tabular-nums">
          ({count})
        </span>
      )}
    </div>
  );
}
