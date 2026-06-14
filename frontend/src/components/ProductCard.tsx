import StarRating from './StarRating';

interface ProductCardProps {
  image: string;
  title: string;
  price: string;
  rating: number;
  category: string;
}

export default function ProductCard({ image, title, price, rating, category }: ProductCardProps) {
  return (
    <div className="group bg-cotton-white rounded-2xl overflow-hidden shadow-card transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1">
      <div className="relative overflow-hidden aspect-[3/4]">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-400 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-[rgba(44,24,16,0.3)] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <button className="btn-primary text-[0.8125rem] py-[10px] px-6">Buy Now</button>
        </div>
      </div>
      <div className="p-5">
        <span
          className="font-body font-medium text-[0.6875rem] uppercase tracking-[0.1em]"
          style={{ color: 'var(--golden-wheat)' }}
        >
          {category}
        </span>
        <h3
          className="font-heading font-medium text-[1.125rem] mt-1 truncate"
          style={{ color: 'var(--dark-espresso)' }}
        >
          {title}
        </h3>
        <div className="flex items-center justify-between mt-2">
          <span className="font-body font-semibold text-[1rem]" style={{ color: 'var(--golden-wheat)' }}>
            {price}
          </span>
          <StarRating rating={rating} />
        </div>
      </div>
    </div>
  );
}
