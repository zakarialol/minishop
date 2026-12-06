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
      className={`rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors duration-200 hover:bg-slate-700 ${className}`}
    >
      Add to cart
    </button>
  );
}
