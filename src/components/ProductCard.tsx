type ProductCardProps = {
  name: string;
  description: string;
  price: string;
  badge: string;
  gradientFrom: string;
  gradientTo: string;
  emoji: string;
};

export default function ProductCard({
  name,
  description,
  price,
  badge,
  gradientFrom,
  gradientTo,
  emoji,
}: ProductCardProps) {
  return (
    <div className="group bg-white rounded-3xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col">
      {/* Image area */}
      <div
        className="relative aspect-square flex items-center justify-center"
        style={{ background: `linear-gradient(135deg, ${gradientFrom}, ${gradientTo})` }}
      >
        {/* Badge */}
        <span className="absolute top-3 right-3 bg-white/90 text-brand-peach-dark font-sans font-semibold text-xs px-3 py-1 rounded-full shadow-sm">
          {badge}
        </span>
        {/* Product emoji illustration */}
        <span className="text-7xl sm:text-8xl group-hover:scale-110 transition-transform duration-300 select-none">
          {emoji}
        </span>
      </div>

      {/* Card body */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        <h3 className="font-display font-semibold text-brand-ink text-lg leading-snug">
          {name}
        </h3>
        <p className="font-sans text-brand-muted text-sm leading-relaxed line-clamp-2 flex-1">
          {description}
        </p>
        <div className="flex items-center justify-between mt-1">
          <span className="font-sans font-semibold text-brand-teal text-base">
            {price}
          </span>
        </div>
        <button className="w-full border-2 border-brand-peach text-brand-peach hover:bg-brand-peach hover:text-white font-sans font-semibold text-sm py-2.5 rounded-full transition-colors duration-200">
          Pesan Sekarang
        </button>
      </div>
    </div>
  );
}
