import { Link } from "react-router-dom";
import {
  Star,
  Clock3,
  MapPin,
  Sparkles,
  Heart,
  Bike,
  ArrowRight,
} from "lucide-react";

const StoreCard = ({ store }) => {
  return (
    <div className="interactive-lift group overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={store.image}
          alt={store.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
        />

        {/* Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />

        {/* AI Badge */}
        <div className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-gradient-ai px-3 py-1.5 text-sm font-medium text-white shadow-glow-violet">
          <Sparkles size={14} />
          AI Recommended
        </div>

        {/* Wishlist */}
        <button
          type="button"
          aria-label="Add to wishlist"
          className="absolute right-4 top-4 rounded-full bg-card/90 p-2 shadow-soft backdrop-blur transition hover:scale-110"
        >
          <Heart className="h-5 w-5 text-muted-foreground hover:text-destructive" />
        </button>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-medium text-foreground">{store.name}</h2>
            <p className="mt-1.5 text-sm text-muted-foreground">{store.description}</p>
          </div>

          <div className="flex h-fit shrink-0 items-center gap-1 rounded-xl bg-marigold-light/15 px-3 py-2 font-semibold text-marigold-dark">
            <Star size={16} className="fill-marigold-light text-marigold-light" />
            {store.rating}
          </div>
        </div>

        {/* Info */}
        <div className="mt-5 flex flex-wrap gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <MapPin size={16} />
            {store.distance}
          </div>
          <div className="flex items-center gap-1.5">
            <Clock3 size={16} />
            {store.delivery}
          </div>
          <div className="flex items-center gap-1.5">
            <Bike size={16} />
            Free Delivery
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <span className="rounded-full bg-jade/10 px-4 py-2 text-sm font-semibold text-jade">
            ● Open Now
          </span>

          <Link
            to={`/store/${store.id}`}
            className="group/link flex items-center gap-1.5 rounded-xl bg-gradient-marigold px-5 py-3 text-sm font-semibold text-white shadow-glow-marigold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lifted"
          >
            Visit Store
            <ArrowRight size={15} className="transition-transform duration-300 group-hover/link:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default StoreCard;
