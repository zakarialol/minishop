type ShopNowButtonProps = {
  onClick: () => void;
  className?: string;
};
export default function ShopNowButton({
  onClick,
  className = "",
}: ShopNowButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full min-w-23.5 bg-orange-500 px-4 py-2 text-xs font-semibold text-white transition-colors duration-200 hover:bg-orange-600 shrink-0 w-fit h-fit cursor-pointer ${className}`}
    >
      Shop now
    </button>
  );
}
