type CarouselDotProps = {
  isActive: boolean;
  onClick: () => void;
};

export default function DotBtn({ isActive, onClick }: CarouselDotProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Go to slide"
      className={`h-2.5 w-2.5 rounded-full transition-all duration-300 cursor-pointer ${
        isActive
          ? "bg-orange-500 scale-125 w-4"
          : "bg-gray-300 hover:bg-gray-400"
      }`}
    />
  );
}
