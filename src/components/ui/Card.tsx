//
import AddToCartButton from "./AddToCartButton";
import ShopNowButton from "./ShopNowBtn";
//zustand store
import { favoriteStore } from "../../store/favorite";
//tsx
import FavoriteBtn from "./favoriteBtn";
//
import { memo, useEffect } from "react";

interface product {
  id: number;
  name: string;
  price: number;
  featured: boolean;
  category: string;
  description: string;
  image: string;
}
interface prodcutProps {
  product: product;
  onClick?: () => void;
}
export default memo(function ProductCard({ product }: prodcutProps) {
  const favorite = favoriteStore((state) => state.favorites);
  const toggleFavoriteBtn = favoriteStore((state) => state.toggleFavoriteBtn);
  useEffect(() => {
    console.log(favorite, "favorite");
  }, [favorite]);

  return (
    <article className="relative group overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-lg">
      <FavoriteBtn
        onClick={() => {
          toggleFavoriteBtn(product.id);
        }}
        product={product}
      />
      {/* Product image */}
      <div className="aspect-square overflow-hidden bg-gray-100">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Product information */}
      <div className="flex flex-col gap-3 p-4">
        <div>
          <h3 className="text-base font-semibold text-gray-800">
            {product.name}
          </h3>

          {product.description && (
            <p className="mt-1 line-clamp-2 text-sm text-gray-500">
              {product.description}
            </p>
          )}
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className="text-lg font-bold text-gray-900">
            ${product.price.toFixed(2)}
          </span>
          {/* //action buttons for card ******* * */}
          <div className="flex gap-2 flex-col lg:flex-row ">
            <ShopNowButton
              onClick={() => {
                console.log("hello world");
              }}
            />
            <AddToCartButton
              onClick={() => {
                console.log("hello world");
              }}
            />
          </div>
          {/* // end of actions button for card ************ */}
        </div>
      </div>
    </article>
  );
});
