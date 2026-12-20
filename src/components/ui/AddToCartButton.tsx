type AddToCartButtonProps = {
  onClick: () => void;
  className?: string;
};

export default function AddToCartButton({
  onClick,
  className = "",
}: AddToCartButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full min-w-23.5 bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors duration-200 hover:bg-slate-700 cursor-pointer ${className}`}
    >
      Add to cart
    </button>
  );
}
