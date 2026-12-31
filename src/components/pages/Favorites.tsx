import { ShoppingCart } from "lucide-react";
import { favoriteStore } from "../../store/favorite";
import data from "../../data/product";
//importing jsx ----------------------
import Card from "../ui/Card";
import EmptyFavorites from "../ui/EmptyFavorites";
//?--------------returning jsx -----------------
export default function Favorites() {
  const favorites = favoriteStore((state) => state.favorites);
  const favoritesProduct = Object.values(data)
    .flat()
    .filter((product) => favorites.includes(product.id));
  console.log(favoritesProduct, "favorites product");
  return (
    <>
      {favoritesProduct.length === 0 ? (
        <EmptyFavorites />
      ) : (
        <>
          {" "}
          <div className="mb-8 mt-15 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between px-2 lg:px-[10%]">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-800 sm:text-3xl">
                My Wishlist
              </h1>

              <p className="mt-1 text-sm text-slate-500 sm:text-base">
                Your saved products, all in one place.
              </p>

              <p className="mt-3 text-sm font-medium text-slate-600">
                {favorites.length} items saved
              </p>
            </div>

            <button
              onClick={() => {
                console.log("hello world");
              }}
              disabled={favorites.length === 0}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
            >
              <ShoppingCart size={18} />
              Add All to Cart
            </button>
          </div>
          <div className="grid xs:grid-cols-2  2xl:grid-cols-3 gap-8 px-2 lg:px-[10%]">
            {favoritesProduct.map((product) => (
              <Card key={product.id} product={product} />
            ))}
          </div>
        </>
      )}
    </>
  );
}
