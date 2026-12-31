import { Heart, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";

function EmptyFavorites() {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-slate-100 bg-white px-5 py-16 text-center sm:py-20">
      <div className="mb-5 flex size-20 items-center justify-center rounded-full bg-orange-50">
        <Heart size={36} className="text-orange-500" />
      </div>

      <h2 className="text-xl font-bold text-slate-800 sm:text-2xl">
        Your wishlist is empty!
      </h2>

      <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
        You haven't saved any products yet. Explore our collection and add your
        favorite items here.
      </p>

      <Link
        to="/"
        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
      >
        <ShoppingBag size={18} />
        Start Shopping
      </Link>
    </div>
  );
}

export default EmptyFavorites;
