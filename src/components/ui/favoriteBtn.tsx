import { Heart } from "lucide-react";
import { favoriteStore } from "../../store/favorite";
//types -------------
import type { product } from "../../types/reusedtypes";
type FavoriteButtonProps = {
  onClick: () => void;
  product: product;
};

export default function FavoriteBtn({ onClick, product }: FavoriteButtonProps) {
  const isFavorite: boolean = favoriteStore((state) =>
    state.favorites.includes(product.id),
  );
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
      className="absolute z-40 top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm transition-all duration-200 hover:scale-110 hover:bg-orange-50"
    >
      <Heart
        size={19}
        strokeWidth={2}
        className={
          isFavorite ? "fill-orange-500 text-orange-500" : "text-slate-500"
        }
      />
    </button>
  );
}
