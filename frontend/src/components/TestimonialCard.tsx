import StarRating from './StarRating';

interface TestimonialCardProps {
  name: string;
  role: string;
  quote: string;
  rating: number;
  avatar: string;
}

export default function TestimonialCard({ name, role, quote, rating, avatar }: TestimonialCardProps) {
  return (
    <div
      className="rounded-2xl p-8 flex-shrink-0"
      style={{
        minWidth: '360px',
        maxWidth: '360px',
        background: 'rgba(250, 250, 246, 0.92)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        boxShadow: '0 4px 24px rgba(44, 24, 16, 0.06)',
      }}
    >
      <div className="flex items-center gap-4">
        <img
          src={avatar}
          alt={name}
          className="w-16 h-16 rounded-full object-cover"
          style={{ border: '2px solid var(--golden-wheat)' }}
        />
        <div>
          <h4 className="font-heading font-medium text-[1.125rem]" style={{ color: 'var(--dark-espresso)' }}>
            {name}
          </h4>
          <span className="font-body text-[0.8125rem]" style={{ color: 'var(--muted-espresso)' }}>
            {role}
          </span>
        </div>
      </div>
      <div className="mt-3">
        <StarRating rating={rating} />
      </div>
      <p
        className="font-body text-[0.9375rem] mt-3 leading-[1.7] italic"
        style={{ color: 'var(--muted-espresso)' }}
      >
        &ldquo;{quote}&rdquo;
      </p>
    </div>
  );
}
